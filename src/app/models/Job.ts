// src/app/models/Job.ts
import mongoose, { Schema, Document } from 'mongoose';
// Ensure ScreeningQuestion model is imported and registered first
import './ScreeningQuestion';

export enum JobStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  CLOSED = 'CLOSED'
}

export enum JobType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  CONTRACT = 'CONTRACT',
  FREELANCE = 'FREELANCE',
  INTERNSHIP = 'INTERNSHIP'
}

// Commission configuration - can be moved to a config file
export const COMMISSION_CONFIG = {
  DEFAULT_REDUCTION_PERCENTAGE: 40, // 40% reduction by default
  MIN_COMMISSION_PERCENTAGE: 1, // Minimum 1% commission
  MAX_COMMISSION_PERCENTAGE: 50, // Maximum 50% commission
};

export interface IJobCommission {
  originalPercentage: number; // Set by company
  recruiterPercentage: number; // Calculated and shown to recruiters
  platformFeePercentage: number; // Platform's cut
  reductionPercentage: number; // Configurable reduction percentage
  originalAmount: number; // Original commission amount
  recruiterAmount: number; // Amount shown to recruiters
}

export interface IJob extends Document {
  applicantCount: number;
  title: string;
  jobCode: string;
  postedBy: mongoose.Types.ObjectId;
  postedDate: Date;
  country: string;
  location: string;
  status: JobStatus;
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  paymentTerms: string;
  positions: number;
  jobType: JobType;
  experienceLevel: {
    min: number;
    max: number;
  };
  compensationDetails: string;
  replacementTerms: string;
  
  // Updated commission structure
  commission: IJobCommission;
  
  // Legacy fields for backward compatibility
  commissionPercentage: number;
  commissionAmount: number;
  
  description: string;
  companyDescription?: string; // Optional company description
  sourcingGuidelines: string;
  screeningQuestions: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  // Added property for team member name
  postedByName?: string;        // Name of the user who posted the job
  postedByCompany?: string;
}

const CommissionSchema = new Schema<IJobCommission>({
  originalPercentage: { type: Number, required: true },
  recruiterPercentage: { type: Number, required: true },
  platformFeePercentage: { type: Number, required: true },
  reductionPercentage: { type: Number, default: COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE },
  originalAmount: { type: Number, required: true },
  recruiterAmount: { type: Number, required: true }
});

const JobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true },
    jobCode: { type: String, required: true, unique: true },
    postedBy: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User',
      required: true 
    },
    postedDate: { type: Date, default: Date.now },
    country: { type: String, required: true },
    location: { type: String, required: true },
    status: { 
      type: String, 
      enum: Object.values(JobStatus), 
      default: JobStatus.DRAFT,
      required: true 
    },
    salary: {
      min: { type: Number, required: true },
      max: { type: Number, required: true },
      currency: { type: String, default: 'USD', required: true }
    },
    paymentTerms: { type: String },
    positions: { type: Number, default: 1, required: true },
    jobType: { 
      type: String, 
      enum: Object.values(JobType), 
      default: JobType.FULL_TIME,
      required: true 
    },
    experienceLevel: {
      min: { type: Number, required: true },
      max: { type: Number, required: true }
    },
    compensationDetails: { type: String },
    replacementTerms: { type: String },
    
    // New commission structure
    commission: {
      type: CommissionSchema,
      required: true
    },
    
    // Legacy fields for backward compatibility
    commissionPercentage: { type: Number },
    commissionAmount: { type: Number },
    
    description: { type: String, required: true },
    companyDescription: { type: String, default: '' }, // Optional field
    sourcingGuidelines: { type: String },
    screeningQuestions: [{ 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'ScreeningQuestion' 
    }],
  },
  { timestamps: true }
);

// Commission calculation utilities
export class CommissionCalculator {
  static calculateRecruiterCommission(
    originalCommission: number,
    reductionPercentage: number = COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE
  ): number {
    if (originalCommission <= 0) return 0;
    
    const reduction = (originalCommission * reductionPercentage) / 100;
    const recruiterCommission = originalCommission - reduction;
    
    // Ensure minimum commission
    return Math.max(recruiterCommission, COMMISSION_CONFIG.MIN_COMMISSION_PERCENTAGE);
  }

  static calculatePlatformFee(
    originalCommission: number,
    recruiterCommission: number
  ): number {
    return Math.max(0, originalCommission - recruiterCommission);
  }

  static calculateCommissionAmount(
    salary: number,
    commissionPercentage: number
  ): number {
    return (salary * commissionPercentage) / 100;
  }

  static createCommissionStructure(
    originalPercentage: number,
    maxSalary: number,
    reductionPercentage: number = COMMISSION_CONFIG.DEFAULT_REDUCTION_PERCENTAGE
  ): IJobCommission {
    const recruiterPercentage = this.calculateRecruiterCommission(originalPercentage, reductionPercentage);
    const platformFeePercentage = this.calculatePlatformFee(originalPercentage, recruiterPercentage);
    const originalAmount = this.calculateCommissionAmount(maxSalary, originalPercentage);
    const recruiterAmount = this.calculateCommissionAmount(maxSalary, recruiterPercentage);

    return {
      originalPercentage,
      recruiterPercentage,
      platformFeePercentage,
      reductionPercentage,
      originalAmount,
      recruiterAmount
    };
  }
}

// Create a unique job code if not provided
JobSchema.pre('save', async function(next) {
  if (this.isNew && !this.jobCode) {
    const date = new Date();
    this.jobCode = `JOB-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  
  // Handle commission calculation for new jobs or when commission data changes
  if (this.isNew || this.isModified('commission.originalPercentage') || this.isModified('salary.max')) {
    if (this.commission?.originalPercentage && this.salary?.max) {
      const commissionData = CommissionCalculator.createCommissionStructure(
        this.commission.originalPercentage,
        this.salary.max,
        this.commission.reductionPercentage
      );
      this.commission = commissionData;
      
      // Update legacy fields for backward compatibility
      this.commissionPercentage = this.commission.originalPercentage;
      this.commissionAmount = this.commission.originalAmount;
    }
  }
  
  next();
});

// Use modelName to avoid issues with hot reloading
const Job = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default Job;