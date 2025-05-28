import { UserRole } from "@/app/models/User";
import { IJob } from "@/app/models/Job";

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
export const calculateCommissionAmount = (salary: number, percentage: number): number => {
  return (salary * percentage) / 100;
};

// Function to transform job data based on user role
export const transformJobForUser = (job: any, userRole: string): IJob => {
  const jobObj = job.toObject ? job.toObject() : job;

  // If user is a recruiter, show reduced commission
  if (userRole === UserRole.RECRUITER) {
    // Get the original commission data
    const originalCommission = jobObj.commission || {};
    const originalPercentage = originalCommission.originalPercentage || jobObj.commissionPercentage || 0;
    const reductionPercentage = originalCommission.reductionPercentage || COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE;
    
    // Calculate recruiter-visible commission
    const recruiterPercentage = calculateRecruiterCommission(originalPercentage, reductionPercentage);
    const recruiterAmount = calculateCommissionAmount(jobObj.salary?.max || 0, recruiterPercentage);
    
    // Return job with recruiter-visible commission data
    return {
      ...jobObj,
      // Show recruiter commission as the main commission fields
      commissionPercentage: recruiterPercentage,
      commissionAmount: recruiterAmount,
      commission: {
        ...jobObj.commission,
        recruiterPercentage,
        recruiterAmount,
      },
    };
  }

  // For other roles, return the job as-is
  return jobObj;
};