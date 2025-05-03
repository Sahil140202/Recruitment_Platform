import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Job from './../../../models/Job';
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

    // Update the job
    const updatedJob = await Job.findByIdAndUpdate(
      params.id,
      { $set: jobData },
      { new: true }
    );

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