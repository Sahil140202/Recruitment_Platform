//src/app/api/jobs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../lib/db';
import Job from './../../models/Job';
import User from './../../models/User';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from './../../lib/auth';
import { UserRole } from './../../models/User';
import mongoose from 'mongoose';

export async function GET(req: NextRequest) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();

    // Different handling based on user role
    let jobs;
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      // Admin and Internal users can see all jobs
      jobs = await Job.find().sort({ createdAt: -1 });
    } else if (userData.role === UserRole.COMPANY) {
      // Get the current user to check isPrimary status
      const currentUser = await User.findById(userData.userId);
      
      if (currentUser?.isPrimary) {
        // Primary company users can see all jobs from their company (including those posted by their team members)
        const companyMembers = await User.find({ 
          $or: [
            { _id: userData.userId },
            { parentId: userData.userId }
          ]
        }).select('_id');
        
        const memberIds = companyMembers.map(member => member._id);
        jobs = await Job.find({ postedBy: { $in: memberIds } }).sort({ createdAt: -1 });
        
        // Add poster name information for better context
        const posters = await User.find({ _id: { $in: memberIds } }).select('_id name');
        const posterMap = new Map(posters.map(user => [user._id.toString(), user.name]));
        
        jobs = jobs.map(job => {
          const jobObj = job.toObject();
          jobObj.postedByName = posterMap.get(job.postedBy.toString());
          return jobObj;
        });
      } else {
        // Non-primary company users can only see their own jobs
        jobs = await Job.find({ postedBy: userData.userId }).sort({ createdAt: -1 });
      }
    } else if (userData.role === UserRole.RECRUITER) {
      // Recruiters can see all active jobs
      jobs = await Job.find({ status: 'ACTIVE' }).sort({ createdAt: -1 });
    } else {
      // Default case - return an empty array
      jobs = [];
    }

    return NextResponse.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    // Only Company, Admin, and Internal users can create jobs
    if (!authorizeRoles(req, [UserRole.COMPANY, UserRole.ADMIN, UserRole.INTERNAL])) {
      return forbidden();
    }

    await connectDb();
    const jobData = await req.json();

    // Create a unique job code if not provided
    if (!jobData.jobCode) {
      const date = new Date();
      jobData.jobCode = `JOB-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
    }

    // Add the user ID as the poster
    jobData.postedBy = userData.userId;

    // Create the job
    const job = new Job(jobData);
    await job.save();

    return NextResponse.json(job);
  } catch (error) {
    console.error('Create job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}