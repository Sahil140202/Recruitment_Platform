import mongoose, { Schema, Document } from 'mongoose';

export enum QuestionType {
  NUMERIC = 'NUMERIC',
  TEXT = 'TEXT',
  YESNO = 'YESNO'
}

export interface IScreeningQuestion extends Document {
  jobId: mongoose.Types.ObjectId;
  question: string;
  questionType: QuestionType;
  isRequired: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ScreeningQuestionSchema = new Schema<IScreeningQuestion>(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true
    },
    question: { type: String, required: true },
    questionType: { 
      type: String, 
      enum: Object.values(QuestionType), 
      required: true 
    },
    isRequired: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.models.ScreeningQuestion || mongoose.model<IScreeningQuestion>('ScreeningQuestion', ScreeningQuestionSchema);

