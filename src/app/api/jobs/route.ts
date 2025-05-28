//src/app/api/jobs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from './../../lib/db';
import Job from './../../models/Job';
import User from './../../models/User';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from './../../lib/auth';
import { UserRole } from './../../models/User';
import { transformJobForUser } from '@/app/lib/jobUtils';
import mongoose from 'mongoose';

// Commission configuration - should match frontend config
const COMMISSION_CONFIG = {
  DEFAULT_REDUCTION_PERCENTAGE: 40,
  MIN_COMMISSION_PERCENTAGE: 1,
  MAX_COMMISSION_PERCENTAGE: 50,
};

// Function to calculate recruiter commission
const calculateRecruiterCommission = (
  originalCommission: number,
  reductionPercentage: number = COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE
): number => {
  if (originalCommission <= 0) return 0;
  
  const reduction = (originalCommission * reductionPercentage) / 100;
  const recruiterCommission = originalCommission - reduction;
  
  return Math.max(recruiterCommission, COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE);
};

// Function to calculate commission amount
const calculateCommissionAmount = (salary: number, percentage: number): number => {
  return (salary * percentage) / 100;
};

// Function to transform job data based on user role
// const transformJobForUser = (job: any, userRole: string) => {
//   const jobObj = job.toObject ? job.toObject() : job;

//   // If user is a recruiter, show reduced commission
//   if (userRole === UserRole.RECRUITER) {
//     // Get the original commission data
//     const originalCommission = jobObj.commission || {};
//     const originalPercentage = originalCommission.originalPercentage || jobObj.commissionPercentage || 0;
//     const reductionPercentage = originalCommission.reductionPercentage || COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE;
    
//     // Calculate recruiter-visible commission
//     const recruiterPercentage = calculateRecruiterCommission(originalPercentage, reductionPercentage);
//     const recruiterAmount = calculateCommissionAmount(jobObj.salary?.max || 0, recruiterPercentage);
    
//     // Return job with recruiter-visible commission data
//     return {
//       ...jobObj,
//       // Show recruiter commission as the main commission fields
//       commissionPercentage: recruiterPercentage,
//       commissionAmount: calculateCommissionAmount(
//         jobObj.salary?.max || 0, 
//         recruiterPercentage
//       ),
//       commission: {
//         recruiterPercentage,
//         recruiterAmount,
//         // Hide company-specific data from recruiters
//       },
//     };
//   }

//   // For company users, admin, and internal users - show full commission data
//   return jobObj;
// };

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
      // Recruiters can see all active jobs with reduced commission
      jobs = await Job.find({ status: 'ACTIVE' }).sort({ createdAt: -1 });
    } else {
      // Default case - return an empty array
      jobs = [];
    }

    // Transform jobs based on user role (apply commission reduction for recruiters)
    const transformedJobs = jobs.map(job => transformJobForUser(job, userData.role));

    return NextResponse.json(transformedJobs);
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

    // Process commission data - Enhanced for admin control
    if (jobData.commission) {
      const commission = jobData.commission;
      
      // If admin/internal user is creating the job, they can set custom reduction
      if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
        // Admin can set custom commission structure
        const originalPercentage = commission.originalPercentage || commission.recruiterPercentage;
        const reductionPercentage = commission.reductionPercentage !== undefined 
          ? commission.reductionPercentage 
          : COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE;
        
        // If admin sets recruiterPercentage directly, calculate backward
        let recruiterPercentage;
        if (commission.recruiterPercentage !== undefined && commission.originalPercentage === undefined) {
          recruiterPercentage = commission.recruiterPercentage;
          // Calculate what the original should be
          const calculatedOriginal = recruiterPercentage / (1 - reductionPercentage / 100);
          jobData.commission.originalPercentage = Math.min(calculatedOriginal, COMMISSION_CONFIG.MAX_COMMISSION_PERCENTAGE);
        } else {
          recruiterPercentage = calculateRecruiterCommission(originalPercentage, reductionPercentage);
        }
        
        const platformFeePercentage = (commission.originalPercentage || originalPercentage) - recruiterPercentage;
        
        // Calculate amounts based on maximum salary
        const maxSalary = jobData.salary?.max || 0;
        const originalAmount = calculateCommissionAmount(maxSalary, commission.originalPercentage || originalPercentage);
        const recruiterAmount = calculateCommissionAmount(maxSalary, recruiterPercentage);
        
        // Update commission object with calculated values
        jobData.commission = {
          originalPercentage: commission.originalPercentage || originalPercentage,
          recruiterPercentage,
          platformFeePercentage,
          reductionPercentage,
          originalAmount,
          recruiterAmount,
        };
      } else {
        // Company users get standard calculation
        const originalPercentage = commission.originalPercentage;
        const reductionPercentage = COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE;
        const recruiterPercentage = calculateRecruiterCommission(originalPercentage, reductionPercentage);
        const platformFeePercentage = originalPercentage - recruiterPercentage;
        
        const maxSalary = jobData.salary?.max || 0;
        const originalAmount = calculateCommissionAmount(maxSalary, originalPercentage);
        const recruiterAmount = calculateCommissionAmount(maxSalary, recruiterPercentage);
        
        jobData.commission = {
          originalPercentage,
          recruiterPercentage,
          platformFeePercentage,
          reductionPercentage,
          originalAmount,
          recruiterAmount,
        };
      }
      
      // Set legacy fields for backward compatibility
      jobData.commissionPercentage = jobData.commission.originalPercentage;
      jobData.commissionAmount = jobData.commission.originalAmount;
    } else if (jobData.commissionPercentage) {
      // Handle legacy commission format
      const originalPercentage = jobData.commissionPercentage;
      const reductionPercentage = COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE;
      const recruiterPercentage = calculateRecruiterCommission(originalPercentage, reductionPercentage);
      const platformFeePercentage = originalPercentage - recruiterPercentage;
      
      const maxSalary = jobData.salary?.max || 0;
      const originalAmount = calculateCommissionAmount(maxSalary, originalPercentage);
      const recruiterAmount = calculateCommissionAmount(maxSalary, recruiterPercentage);
      
      // Create commission object
      jobData.commission = {
        originalPercentage,
        recruiterPercentage,
        platformFeePercentage,
        reductionPercentage,
        originalAmount,
        recruiterAmount,
      };
      
      jobData.commissionAmount = originalAmount;
    }

    // Enhanced validation for admin users
    if (jobData.commission?.originalPercentage) {
      const { originalPercentage } = jobData.commission;
      
      if (originalPercentage < COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE) {
        return NextResponse.json(
          { error: `Commission percentage must be at least ${COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE}%` },
          { status: 400 }
        );
      }
      
      if (originalPercentage > COMMISSION_CONFIG.MAX_COMMISSION_PERCENTAGE) {
        return NextResponse.json(
          { error: `Commission percentage cannot exceed ${COMMISSION_CONFIG.MAX_COMMISSION_PERCENTAGE}%` },
          { status: 400 }
        );
      }
    }

    // Validate recruiter commission for admin users
    if (userData.role === UserRole.ADMIN || userData.role === UserRole.INTERNAL) {
      if (jobData.commission?.recruiterPercentage < COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE) {
        return NextResponse.json(
          { error: `Recruiter commission percentage must be at least ${COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE}%` },
          { status: 400 }
        );
      }
    }

    // Add the user ID as the poster
    jobData.postedBy = userData.userId;

    // Create the job
    const job = new Job(jobData);
    await job.save();

    // Transform the created job based on user role before returning
    const transformedJob = transformJobForUser(job, userData.role);

    return NextResponse.json(transformedJob);
  } catch (error) {
    console.error('Create job error:', error);
    
    // Handle validation errors
    if (typeof error === 'object' && error !== null && 'name' in error && (error as any).name === 'ValidationError') {
      const validationErrors = Object.values((error as any).errors).map((err: any) => err.message);
      return NextResponse.json(
        { error: 'Validation error', details: validationErrors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}