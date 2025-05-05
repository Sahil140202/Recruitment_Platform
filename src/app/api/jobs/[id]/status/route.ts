import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../../lib/db';
import Job, { JobStatus } from './../../../../models/Job';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from './../../../../lib/auth';
import { UserRole } from './../../../../models/User';

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    // Only Company, Admin, and Internal users can update job status
    if (!authorizeRoles(req, [UserRole.COMPANY, UserRole.ADMIN, UserRole.INTERNAL])) {
      return forbidden();
    }

    await connectDb();
    const { status } = await req.json();
    
    // Validate the status value
    if (!Object.values(JobStatus).includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status value' },
        { status: 400 }
      );
    }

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

    // Update only the status field
    const updatedJob = await Job.findByIdAndUpdate(
      params.id,
      { $set: { status } },
      { new: true }
    ).populate('screeningQuestions');

    return NextResponse.json(updatedJob);
  } catch (error) {
    console.error('Update job status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}