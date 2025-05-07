// api/resumes/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Resume from './../../../models/Resume';
import Job from './../../../models/Job';
import { authenticateRequest, unauthorized, forbidden } from './../../../lib/auth';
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
    
    // Find the resume by ID
    const resume = await Resume.findById(params.id)
      .populate({
        path: 'screeningAnswers.questionId',
        model: 'ScreeningQuestion'
      });
      
    if (!resume) {
      return NextResponse.json({ error: 'Resume not found' }, { status: 404 });
    }

    // Find the job related to this resume
    const job = await Job.findById(resume.jobId);
    if (!job) {
      return NextResponse.json({ error: 'Associated job not found' }, { status: 404 });
    }

    // Check access permissions based on role
    if (userData.role === UserRole.COMPANY) {
      // Company users can only access resumes for jobs they posted
      if (job.postedBy.toString() !== userData.userId) {
        return forbidden();
      }
    } else if (userData.role === UserRole.RECRUITER) {
      // Recruiters can only access their own submissions
      if (resume.submittedBy.toString() !== userData.userId) {
        return forbidden();
      }
    } else if (userData.role !== UserRole.ADMIN && userData.role !== UserRole.INTERNAL) {
      // Other roles not allowed
      return forbidden();
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('Get resume error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}