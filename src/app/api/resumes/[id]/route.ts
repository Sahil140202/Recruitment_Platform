// src/app/api/resumes/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Resume from './../../../models/Resume';
import Job from './../../../models/Job';
import User, { UserRole } from './../../../models/User';
import { authenticateRequest, unauthorized, forbidden } from './../../../lib/auth';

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

    // Fetch the resume
    const resume = await Resume.findById(params.id).populate({
      path: 'screeningAnswers.questionId',
      model: 'ScreeningQuestion',
    });

    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Fetch the associated job
    const job = await Job.findById(resume.jobId);
    if (!job) {
      return NextResponse.json({ error: 'Associated job not found' }, { status: 404 });
    }

    // Admin and Internal users have access to all
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      return NextResponse.json(resume);
    }

    // Recruiters can only see resumes they submitted
    if (userData.role === UserRole.RECRUITER) {
      if (resume.submittedBy.toString() !== userData.userId) {
        return forbidden();
      }
      return NextResponse.json(resume);
    }

    // Company users
    if (userData.role === UserRole.COMPANY) {
      const currentUser = await User.findById(userData.userId);

      if (!currentUser) return forbidden();

      if (currentUser.isPrimary) {
        // Get all company member IDs (including primary)
        const members = await User.find({
          $or: [
            { _id: currentUser._id },
            { parentId: currentUser._id },
          ],
        }).select('_id');

        const memberIds = members.map(m => m._id.toString());

        if (!memberIds.includes(job.postedBy.toString())) {
          return forbidden();
        }

        return NextResponse.json(resume);
      } else {
        // Non-primary can only access jobs they posted
        if (job.postedBy.toString() !== currentUser._id.toString()) {
          return forbidden();
        }

        return NextResponse.json(resume);
      }
    }

    return forbidden(); // All other roles blocked
  } catch (error) {
    console.error('Get resume error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
