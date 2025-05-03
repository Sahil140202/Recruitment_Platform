import mongoose, { Schema, Document } from 'mongoose';

export enum JobStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  FILLED = 'FILLED',
  CLOSED = 'CLOSED'
}

export interface IJob extends Document {
  clientName: string;
  jobCode: string;
  country: string;
  location: string;
  status: JobStatus;
  salary: string;
  paymentTerms: string;
  positions: number;
  jobType: string;
  experience: string;
  compensationDetails: string;
  replacementTerms: string;
  recruitmentFeePercentage: number;
  recruitmentFeeAmount: number;
  jobDescription: string;
  sourcingGuidelines: string;
  screeningQuestions: mongoose.Types.ObjectId[];
  postedBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    clientName: { type: String, required: true },
    jobCode: { type: String, required: true, unique: true },
    country: { type: String, required: true },
    location: { type: String, required: true },
    status: { 
      type: String, 
      enum: Object.values(JobStatus), 
      default: JobStatus.ACTIVE 
    },
    salary: { type: String, required: true },
    paymentTerms: { type: String, required: true },
    positions: { type: Number, required: true },
    jobType: { type: String, required: true },
    experience: { type: String, required: true },
    compensationDetails: { type: String, required: true },
    replacementTerms: { type: String, required: true },
    recruitmentFeePercentage: { type: Number, required: true },
    recruitmentFeeAmount: { type: Number, required: true },
    jobDescription: { type: String, required: true },
    sourcingGuidelines: { type: String, required: true },
    screeningQuestions: [{ 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'ScreeningQuestion' 
    }],
    postedBy: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);