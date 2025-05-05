// src/app/api/jobs/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Job from './../../../models/Job';
import ScreeningQuestion from './../../../models/ScreeningQuestion'; // Import to ensure the model is registered
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from './../../../lib/auth';
import { UserRole } from './../../../models/User';

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    // Ensure params.id is a valid ObjectId format
    if (!params.id || params.id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    // First load the job without population
    const job = await Job.findById(params.id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Verify user is authorized to view this job
    if (
      userData.role === UserRole.COMPANY &&
      job.postedBy.toString() !== userData.userId
    ) {
      return forbidden();
    }
    
    // Now populate if needed
    if (job.screeningQuestions && job.screeningQuestions.length > 0) {
      await job.populate('screeningQuestions');
    }

    return NextResponse.json(job);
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
  { params }: { params: { id: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    // Validate ID
    if (!params.id || params.id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    const jobData = await req.json();
    const job = await Job.findById(params.id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Verify user is authorized to update this job
    if (
      userData.role === UserRole.COMPANY &&
      job.postedBy.toString() !== userData.userId
    ) {
      return forbidden();
    }

    if (userData.role === UserRole.RECRUITER) {
      return forbidden();
    }

    // Update the job - only populate if needed
    const updatedJob = await Job.findByIdAndUpdate(
      params.id,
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
  { params }: { params: { id: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    // Validate ID
    if (!params.id || params.id.length !== 24) {
      return NextResponse.json({ error: 'Invalid job ID format' }, { status: 400 });
    }
    
    const job = await Job.findById(params.id);

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Verify user is authorized to delete this job
    if (
      userData.role === UserRole.COMPANY &&
      job.postedBy.toString() !== userData.userId
    ) {
      return forbidden();
    }

    if (userData.role === UserRole.RECRUITER) {
      return forbidden();
    }

    // Delete the job
    await Job.findByIdAndDelete(params.id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}