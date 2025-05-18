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
  commissionPercentage: number;
  commissionAmount: number;
  description: string;
  sourcingGuidelines: string;
  screeningQuestions: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  // Added property for team member name
  postedByName?: string;
}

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
    commissionPercentage: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    description: { type: String, required: true },
    sourcingGuidelines: { type: String },
    screeningQuestions: [{ 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'ScreeningQuestion' 
    }],
  },
  { timestamps: true }
);

// Create a unique job code if not provided
JobSchema.pre('save', async function(next) {
  if (this.isNew && !this.jobCode) {
    const date = new Date();
    this.jobCode = `JOB-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  next();
});

// Use modelName to avoid issues with hot reloading
const Job = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default Job;