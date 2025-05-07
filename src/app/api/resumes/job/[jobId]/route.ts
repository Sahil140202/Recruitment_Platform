//api/resumes/job/[jobId]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../../lib/db';
import Resume from './../../../../models/Resume';
import Job from './../../../../models/Job';
import { authenticateRequest, unauthorized, forbidden } from './../../../../lib/auth';
import { UserRole } from './../../../../models/User';

export async function GET(
  req: NextRequest,
  { params }: { params: { jobId: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    await connectDb();
    
    // Check if job exists
    const job = await Job.findById(params.jobId);
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Different access rules for different roles
    let resumes;
    
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      // Admin and Internal users can see all resumes for the job
      resumes = await Resume.find({ jobId: params.jobId }).sort({ createdAt: -1 });
    } else if (userData.role === UserRole.COMPANY) {
      // Company users can only see resumes for their own jobs
      if (job.postedBy.toString() !== userData.userId) {
        return forbidden();
      }
      resumes = await Resume.find({ jobId: params.jobId }).sort({ createdAt: -1 });
    } else if (userData.role === UserRole.RECRUITER) {
      // Recruiters can only see their own submissions
      resumes = await Resume.find({ 
        jobId: params.jobId,
        submittedBy: userData.userId 
      }).sort({ createdAt: -1 });
    }

    return NextResponse.json(resumes);
  } catch (error) {
    console.error('Get resumes error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}