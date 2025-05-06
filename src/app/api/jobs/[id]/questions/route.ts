// src/app/api/jobs/[id]/questions/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDb from '../../../../lib/db';
import Job from '../../../../models/Job';
import ScreeningQuestion from '../../../../models/ScreeningQuestion';
import { authenticateRequest, authorizeRoles, unauthorized, forbidden } from '../../../../lib/auth';
import { UserRole } from '../../../../models/User';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userData = authenticateRequest(req);
    if (!userData) {
      return unauthorized();
    }

    // Only Company, Admin, and Internal users can add questions
    if (!authorizeRoles(req, [UserRole.COMPANY, UserRole.ADMIN, UserRole.INTERNAL])) {
      return forbidden();
    }

    await connectDb();
    const id = params.id;
    const { question, questionType, isRequired } = await req.json();

    // Validate input
    if (!question || !questionType) {
      return NextResponse.json(
        { error: 'Question and question type are required' },
        { status: 400 }
      );
    }

    // Check if job exists
    const job = await Job.findById(id);
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Verify user is authorized to add questions to this job
    if (
      userData.role === UserRole.COMPANY &&
      job.postedBy.toString() !== userData.userId
    ) {
      return forbidden();
    }

    // Create the screening question
    const screeningQuestion = new ScreeningQuestion({
      jobId: id,
      question,
      questionType,
      required: isRequired ?? true,
    });

    await screeningQuestion.save();

    // Update the job with the new question ID
    await Job.findByIdAndUpdate(id, {
      $push: { screeningQuestions: screeningQuestion._id },
    });

    return NextResponse.json({
      success: true,
      question: screeningQuestion,
    });
  } catch (error) {
    console.error('Add screening question error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}