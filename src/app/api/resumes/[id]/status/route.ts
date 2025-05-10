// src/app/api/resumes/[id]/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../../lib/db';
import Resume, { ResumeStatus } from './../../../../models/Resume';
import Job from './../../../../models/Job';
import User, { UserRole } from './../../../../models/User';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from './../../../../lib/auth';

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

    // Fetch associated job
    const job = await Job.findById(resume.jobId);
    if (!job) {
      return NextResponse.json({ error: 'Associated job not found' }, { status: 404 });
    }

    // Permission check for Company users
    if (userData.role === UserRole.COMPANY) {
      const currentUser = await User.findById(userData.userId);

      if (!currentUser) return forbidden();

      if (currentUser.isPrimary) {
        const members = await User.find({
          $or: [
            { _id: currentUser._id },
            { parentId: currentUser._id },
          ]
        }).select('_id');

        const memberIds = members.map(m => m._id.toString());

        if (!memberIds.includes(job.postedBy.toString())) {
          return forbidden();
        }
      } else {
        // Non-primary company users can only update resumes for jobs they posted
        if (job.postedBy.toString() !== userData.userId) {
          return forbidden();
        }
      }
    }

    // Update status
    const oldStatus = resume.status;
    resume.status = status as ResumeStatus;
    
    // Update corresponding timestamp based on the new status
    const now = new Date();
    switch (status) {
      case ResumeStatus.SUBMITTED:
        resume.submittedAt = now;
        break;
      case ResumeStatus.REVIEWED:
        resume.reviewedAt = now;
        break;
      case ResumeStatus.SHORTLISTED:
        resume.shortlistedAt = now;
        break;
      case ResumeStatus.ONHOLD:
        resume.onholdAt = now;
        break;
      case ResumeStatus.INTERVIEWED:
        resume.interviewedAt = now;
        break;
      case ResumeStatus.HIRED:
        resume.hiredAt = now;
        break;
      case ResumeStatus.REJECTED:
        resume.rejectedAt = now;
        break;
    }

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