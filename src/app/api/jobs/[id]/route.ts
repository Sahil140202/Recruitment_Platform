// src/app/api/jobs/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Job from './../../../models/Job';
import User from './../../../models/User';
import ScreeningQuestion from './../../../models/ScreeningQuestion';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden, JwtPayload } from './../../../lib/auth';
import { UserRole } from './../../../models/User';
import mongoose from 'mongoose';
import { transformJobForUser } from '@/app/lib/jobUtils';

// Helper function to check if user has access to the job
async function hasAccessToJob(userData: JwtPayload, job: { status: string; postedBy: { toString: () => any; }; }) {
  // Admin and internal users have access to all jobs
  if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
    return true;
  }
  
  // Recruiters can access active jobs
  if (userData.role === UserRole.RECRUITER && job.status === 'ACTIVE') {
    return true;
  }
  
  // Job creator always has access
  if (job.postedBy.toString() === userData.userId) {
    return true;
  }
  
  // Primary company users have access to jobs posted by their team members
  if (userData.role === UserRole.COMPANY) {
    // Get the current user to check isPrimary status
    const currentUser = await User.findById(userData.userId);
    
    if (currentUser?.isPrimary) {
      // Check if the job was posted by a team member
      const teamMember = await User.findOne({
        _id: job.postedBy,
        parentId: userData.userId
      });
      
      if (teamMember) {
        return true;
      }
    }
  }
  
  return false;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    const { id } = await params;
    
    // Ensure id is a valid ObjectId format
    if (!id || id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    // First load the job without population
    const job = await Job.findById(id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Check if user has access to this job
    const hasAccess = await hasAccessToJob(userData, job);
    if (!hasAccess) {
      return forbidden();
    }
    
    // Import and register ScreeningQuestion model before using it
    // This ensures the model is properly registered when we need it
    await import('./../../../models/ScreeningQuestion');
    
    // Now populate if needed
    if (job.screeningQuestions && job.screeningQuestions.length > 0) {
      await job.populate('screeningQuestions');
    }

    // Transform job based on user role FIRST - this handles commission adjustments for recruiters
    let transformedJob = transformJobForUser(job, userData.role);

    // Get job poster details for company name and user name
    const jobPoster = await User.findById(job.postedBy).select('name companyName');
    
    if (jobPoster) {
      // For recruiters, show the company name
      if (userData.role === UserRole.RECRUITER || userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
        transformedJob.postedByCompany = jobPoster.companyName || 'Company';
        transformedJob.postedByName = jobPoster.name || 'Unknown';
      }
      
      // If this job was not posted by the current user and user is primary company user,
      // add postedByName for context
      if (job.postedBy.toString() !== userData.userId && userData.role === UserRole.COMPANY) {
        transformedJob.postedByName = jobPoster.name || 'Team Member';
        transformedJob.postedByCompany = jobPoster.companyName || 'Company';
      }
    }

    return NextResponse.json(transformedJob);
  } catch (error) {
    console.error('Get job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    const { id } = await params;
    
    // Validate ID
    if (!id || id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    const jobData = await req.json();
    const job = await Job.findById(id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Check if user has access to update this job
    // For updates, we need to check if user is primary and can edit team member jobs
    let canEdit = job.postedBy.toString() === userData.userId; // Default: own jobs
    
    if (!canEdit && userData.role === UserRole.COMPANY) {
      // Check if primary user trying to edit team member's job
      const currentUser = await User.findById(userData.userId);
      
      if (currentUser?.isPrimary) {
        // Check if the job was posted by a team member
        const teamMember = await User.findOne({
          _id: job.postedBy,
          parentId: userData.userId
        });
        
        if (teamMember) {
          canEdit = true;
        }
      }
    }
    
    // Allow admin and internal users to edit
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      canEdit = true;
    }
    
    if (!canEdit) {
      return forbidden();
    }

    // Recruiters cannot edit jobs
    if (userData.role === UserRole.RECRUITER) {
      return forbidden();
    }

    // Import and register ScreeningQuestion model before using it
    await import('./../../../models/ScreeningQuestion');
    
    // Update the job - only populate if needed
    const updatedJob = await Job.findByIdAndUpdate(
      id,
      { $set: jobData },
      { new: true }
    );
    
    // Populate only if needed
    if (updatedJob.screeningQuestions && updatedJob.screeningQuestions.length > 0) {
      await updatedJob.populate('screeningQuestions');
    }

    return NextResponse.json(updatedJob);
  } catch (error) {
    console.error('Update job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    const { id } = await params;
    
    // Validate ID
    if (!id || id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    const job = await Job.findById(id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Check if user has access to delete this job
    // For deletions, we need to check if user is primary and can delete team member jobs
    let canDelete = job.postedBy.toString() === userData.userId; // Default: own jobs
    
    if (!canDelete && userData.role === UserRole.COMPANY) {
      // Check if primary user trying to delete team member's job
      const currentUser = await User.findById(userData.userId);
      
      if (currentUser?.isPrimary) {
        // Check if the job was posted by a team member
        const teamMember = await User.findOne({
          _id: job.postedBy,
          parentId: userData.userId
        });
        
        if (teamMember) {
          canDelete = true;
        }
      }
    }
    
    // Allow admin and internal users to delete
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      canDelete = true;
    }
    
    if (!canDelete) {
      return forbidden();
    }

    if (userData.role === UserRole.RECRUITER) {
      return forbidden();
    }

    // Delete the job
    await Job.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}