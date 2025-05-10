import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../../lib/db';
import Resume from './../../../models/Resume';
import Job from './../../../models/Job';
import { authenticateRequest, unauthorized, forbidden } from './../../../lib/auth';
import { UserRole } from './../../../models/User';

export async function GET(req: NextRequest) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    // Only recruiters should access this endpoint
    if (userData.role !== UserRole.RECRUITER) {
      return forbidden();
    }

    await connectDb();

    // Find all resumes submitted by this recruiter
    const resumes = await Resume.find({ 
      submittedBy: userData.userId 
    }).sort({ submittedAt: -1 }).lean();

    // Get unique job IDs from the resumes
    const jobIds = [...new Set(resumes.map(resume => resume.jobId))];
    
    // Fetch job details for all related jobs in a single query
    const jobs = await Job.find({ 
      _id: { $in: jobIds } 
    }).select('_id title company').lean();
    
    // Create a map of job IDs to titles for quick lookup
    const jobMap = (jobs as unknown as Array<{ _id: string; title: string; company: string }>).reduce((map: Record<string, { title: string; company: string }>, job) => {
      map[job._id.toString()] = {
        title: job.title,
        company: job.company
      };
      return map;
    }, {});
    
    // Add job title and company to each resume for convenience
    const resumesWithJobDetails = resumes.map(resume => {
      const jobId = resume.jobId.toString();
      return {
        ...resume,
        jobTitle: jobMap[jobId]?.title || 'Unknown Job',
        companyName: jobMap[jobId]?.company || 'Unknown Company'
      };
    });

    return NextResponse.json(resumesWithJobDetails);
  } catch (error) {
    console.error('Get recruiter submissions error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}