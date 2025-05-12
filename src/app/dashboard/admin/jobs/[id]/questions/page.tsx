// src/dashboard/admin/jobs/[id]/questions/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import ProtectedLayout from '../../../../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../../../../components/layout/DashboardLayout';
import LoadingSpinner from '../../../../../../components/ui/LoadingSpinner';

import { RootState } from '../../../../../store/index';
import { useGetJobByIdQuery, useAddScreeningQuestionMutation, useUpdateScreeningQuestionMutation, useDeleteScreeningQuestionMutation } from '../../../../../store/services/jobsApi';
import { UserRole } from '../../../../../../constants/userRoles';

export default function AdminJobQuestionsPage({ params }: { params: { id: string } }) {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const { id } = params;

  const { data: job, isLoading: isJobLoading, error: jobError } = useGetJobByIdQuery(id);
  const [addScreeningQuestion] = useAddScreeningQuestionMutation();
  const [updateScreeningQuestion] = useUpdateScreeningQuestionMutation();
  const [deleteScreeningQuestion] = useDeleteScreeningQuestionMutation();

  const [newQuestion, setNewQuestion] = useState({
    question: '',
    questionType: 'TEXT',
    required: false,
  });

  // Redirect to appropriate dashboard based on role
  useEffect(() => {
    if (user && user.role !== UserRole.ADMIN && user.role !== UserRole.INTERNAL) {
      router.push(`/dashboard/${user.role.toLowerCase()}`);
    }
  }, [user, router]);

  // Handle new question form submission
  const handleAddQuestion = async () => {
    try {
      await addScreeningQuestion({
          jobId: id, ...newQuestion,
          isRequired: false
      }).unwrap();
      setNewQuestion({ question: '', questionType: 'TEXT', required: false });
    } catch (error) {
      console.error('Failed to add screening question:', error);
    }
  };

  // Handle question update
  const handleUpdateQuestion = async (questionId: string, updatedQuestion: any) => {
    try {
      await updateScreeningQuestion({ questionId, ...updatedQuestion }).unwrap();
    } catch (error) {
      console.error('Failed to update screening question:', error);
    }
  };

  // Handle question delete
  const handleDeleteQuestion = async (questionId: string) => {
    try {
      await deleteScreeningQuestion(questionId).unwrap();
    } catch (error) {
      console.error('Failed to delete screening question:', error);
    }
  };

  if (isJobLoading) {
    return (
      <ProtectedLayout allowedRoles={['ADMIN', 'INTERNAL']}>
        <DashboardLayout>
          <div className="flex items-center justify-center h-80">
            <LoadingSpinner />
          </div>
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  if (jobError) {
    return (
      <ProtectedLayout allowedRoles={['ADMIN', 'INTERNAL']}>
        <DashboardLayout>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
              <h3 className="text-lg font-medium text-red-600">Error loading job details</h3>
              <p className="mt-2 text-sm text-gray-500">
                The job you're looking for could not be found or you don't have permission to view it.
              </p>
              <div className="mt-4">
                <Link
                  href="/dashboard/admin/jobs"
                  className="text-indigo-600 hover:text-indigo-500"
                >
                  Back to jobs list
                </Link>
              </div>
            </div>
          </div>
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout allowedRoles={['ADMIN', 'INTERNAL']}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Manage Screening Questions for {job?.title}</h1>

            {/* Add New Question Form */}
            <div className="bg-white shadow sm:rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Question</h3>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="question" className="block text-sm font-medium text-gray-700">
                    Question
                  </label>
                  <input
                    type="text"
                    id="question"
                    name="question"
                    required
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label htmlFor="questionType" className="block text-sm font-medium text-gray-700">
                    Question Type
                  </label>
                  <select
                    id="questionType"
                    name="questionType"
                    value={newQuestion.questionType}
                    onChange={(e) => setNewQuestion({ ...newQuestion, questionType: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  >
                    <option value="TEXT">Text</option>
                    <option value="NUMERIC">Numeric</option>
                    <option value="YES_NO">Yes/No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Required
                  </label>
                  <input
                    type="checkbox"
                    checked={newQuestion.required}
                    onChange={(e) => setNewQuestion({ ...newQuestion, required: e.target.checked })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Add Question
                  </button>
                </div>
              </div>
            </div>

            {/* List of Questions */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg mt-6">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg font-medium text-gray-900">Screening Questions</h3>
              </div>
              <div className="border-t border-gray-200">
                <ul className="divide-y divide-gray-200">
                  {job?.screeningQuestions?.map((question: any) => (
                    <li key={question._id} className="px-4 py-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{question.question}</p>
                          <div className="flex mt-1">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2">
                              {question.questionType}
                            </span>
                            {question.required && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                Required
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleUpdateQuestion(question._id, { question: question.question, questionType: question.questionType, required: question.required })}
                            className="text-indigo-600 hover:text-indigo-500"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteQuestion(question._id)}
                            className="text-red-600 hover:text-red-500"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}