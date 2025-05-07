//api/resumes/[id]/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../../lib/db';
import Resume, { ResumeStatus } from './../../../../models/Resume';
import Job from './../../../../models/Job';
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

    // Only Company, Admin, and Internal users can update resume status
    if (!authorizeRoles(req, [UserRole.COMPANY, UserRole.ADMIN, UserRole.INTERNAL])) {
      return forbidden();
    }

    await connectDb();
    const { status } = await req.json();

    // Validate status
    if (!status || !Object.values(ResumeStatus).includes(status as ResumeStatus)) {
      return NextResponse.json(
        { error: 'Valid status is required' },
        { status: 400 }
      );
    }

    // Find the resume
    const resume = await Resume.findById(params.id);
    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // If company user, verify they own the job associated with this resume
    if (userData.role === UserRole.COMPANY) {
      const job = await Job.findById(resume.jobId);
      if (!job || job.postedBy.toString() !== userData.userId) {
        return forbidden();
      }
    }

    // Update the resume status
    resume.status = status as ResumeStatus;
    await resume.save();

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Update resume status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}