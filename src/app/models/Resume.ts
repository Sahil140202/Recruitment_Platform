// src/app/models/Resume.ts
import mongoose, { Schema, Document } from 'mongoose';

export enum ResumeStatus {
  SUBMITTED = 'SUBMITTED',
  REVIEWED = 'REVIEWED',
  SHORTLISTED = 'SHORTLISTED',
  ONHOLD = 'ONHOLD',
  INTERVIEWED = 'INTERVIEWED',
  HIRED = 'HIRED',
  REJECTED = 'REJECTED'
}

export interface IResume extends Document {
  rejectedAt: any;
  hiredAt: any;
  interviewedAt(interviewedAt: any): import("react").ReactNode;
  reviewedAt: any;
  submittedAt: string | number | Date;
  submitterName: string;
  jobId: mongoose.Types.ObjectId;
  submittedBy: mongoose.Types.ObjectId;
  candidateName: string;
  email: string;
  phone: string;
  alternativePhone?: string;
  country: string;
  location: string;
  currentCTC: string;
  expectedCTC: string;
  noticePeriod: string;
  qualification: string;
  remarks: string;
  status: ResumeStatus;
  resumeFile: string;
  screeningAnswers: {
    questionId: mongoose.Types.ObjectId;
    answer: string;
  }[];
  notes: {
    userId: mongoose.Types.ObjectId;
    note: string;
    createdAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
  jobTitle: string;
}

const ResumeSchema = new Schema<IResume>(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    candidateName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    alternativePhone: { type: String },
    country: { type: String, required: true },
    location: { type: String, required: true },
    currentCTC: { type: String, required: true },
    expectedCTC: { type: String, required: true },
    noticePeriod: { type: String, required: true },
    qualification: { type: String, required: true },
    remarks: { type: String },
    status: { 
      type: String, 
      enum: Object.values(ResumeStatus), 
      default: ResumeStatus.SUBMITTED 
    },
    resumeFile: { type: String, required: true },
    screeningAnswers: [{
      questionId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ScreeningQuestion',
        required: true
      },
      answer: { type: String, required: true }
    }],
    notes: [{
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      note: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }]
  },
  { timestamps: true }
);

export default mongoose.models.Resume || mongoose.model<IResume>('Resume', ResumeSchema);