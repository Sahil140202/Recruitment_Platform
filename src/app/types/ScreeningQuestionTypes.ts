export enum QuestionType {
    TEXT = 'TEXT',
    MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
    CHECKBOX = 'CHECKBOX',
    BOOLEAN = 'BOOLEAN' 
  }
  
  export interface ScreeningQuestionInterface {
    _id: string;
    jobId: string;
    question: string;
    questionType: QuestionType;
    options?: string[];
    required: boolean;
    // order: number;
    createdAt: Date | string;
    updatedAt: Date | string;
  }