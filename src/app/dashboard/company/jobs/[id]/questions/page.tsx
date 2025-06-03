'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGetJobByIdQuery, useAddScreeningQuestionMutation } from '../../../../../store/services/jobsApi';
import ProtectedLayout from '../../../../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../../../../components/layout/DashboardLayout';
import { Loader2, ArrowLeft, Plus, AlertCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { QuestionType } from './../../../../../types/ScreeningQuestionTypes';
import { ObjectId } from 'mongoose';

export default async function JobQuestionsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { data: job, isLoading, refetch } = useGetJobByIdQuery(( await params).id);
  const [addQuestion, { isLoading: isAdding }] = useAddScreeningQuestionMutation();
  
  // Form state
  const [formData, setFormData] = useState({
    question: '',
    questionType: 'TEXT' as QuestionType,
    isRequired: true
  });
  
  // Show form state
  const [showForm, setShowForm] = useState(false);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle checkbox changes
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      [name]: checked
    });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await addQuestion({
        jobId: (await params).id,
        ...formData,
        required: false
      }).unwrap();
      
      toast.success('Question added successfully');
      setFormData({
        question: '',
        questionType: 'TEXT' as QuestionType,
        isRequired: true
      });
      setShowForm(false);
      refetch();
    } catch (error) {
      toast.error('Failed to add question');
      console.error('Error adding question:', error);
    }
  };

  return (
    <ProtectedLayout allowedRoles={['COMPANY']}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                onClick={async () => router.push(`/dashboard/company/jobs/${(await params).id}`)}
                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Job Details
              </button>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
              </div>
            ) : job ? (
              <>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
                  <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg leading-6 font-medium text-gray-900">Screening Questions</h3>
                      <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Add questions for candidates to answer during application
                      </p>
                    </div>
                    <button
                      onClick={() => setShowForm(!showForm)}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      {showForm ? (
                        'Cancel'
                      ) : (
                        <>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Question
                        </>
                      )}
                    </button>
                  </div>

                  {showForm && (
                    <div className="border-t border-gray-200">
                      <form onSubmit={handleSubmit}>
                        <div className="px-4 py-5 bg-white sm:p-6">
                          <div className="grid grid-cols-6 gap-6">
                            {/* Question */}
                            <div className="col-span-6">
                              <label htmlFor="question" className="block text-sm font-medium text-gray-700">
                                Question*
                              </label>
                              <input
                                type="text"
                                name="question"
                                id="question"
                                value={formData.question}
                                onChange={handleInputChange}
                                required
                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                              />
                            </div>

                            {/* Question Type */}
                            <div className="col-span-6 sm:col-span-3">
                              <label htmlFor="questionType" className="block text-sm font-medium text-gray-700">
                                Answer Type*
                              </label>
                              <select
                                id="questionType"
                                name="questionType"
                                value={formData.questionType}
                                onChange={handleInputChange}
                                required
                                className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                              >
                                <option value="TEXT">Text</option>
                                <option value="NUMERIC">Numeric</option>
                                <option value="YES_NO">Yes/No</option>
                              </select>
                            </div>

                            {/* Is Required */}
                            <div className="col-span-6 sm:col-span-3">
                              <div className="flex items-center h-full pt-5">
                                <input
                                  id="isRequired"
                                  name="isRequired"
                                  type="checkbox"
                                  checked={formData.isRequired}
                                  onChange={handleCheckboxChange}
                                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                />
                                <label htmlFor="isRequired" className="ml-2 block text-sm text-gray-700">
                                  Required question
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                          <button
                            type="submit"
                            disabled={isAdding}
                            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                          >
                            {isAdding ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                Adding...
                              </>
                            ) : (
                              'Add Question'
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}

                  {job.screeningQuestions && job.screeningQuestions.length > 0 ? (
                    <div className="border-t border-gray-200">
                      <ul className="divide-y divide-gray-200">
                        {(job.screeningQuestions as unknown as { _id: ObjectId; question: string; questionType: string; required: boolean }[]).map((question, index) => (
                          <li key={question._id?.toString() || index} className="px-4 py-4">
                            <div className="flex items-start">
                              <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                                {index + 1}
                              </span>
                              <div className="ml-3 flex-1">
                                <p className="text-sm font-medium text-gray-900">{question.question}</p>
                                <div className="mt-1 flex items-center text-sm text-gray-500">
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {question.questionType.replace('_', '/')}
                                  </span>
                                  {question.required && (
                                    <span className="ml-2 inline-flex items-center text-xs text-gray-500">
                                      Required
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="py-6 px-4 text-center border-t border-gray-200">
                      <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 mb-3">
                        <AlertCircle className="h-6 w-6 text-yellow-600" />
                      </div>
                      <h3 className="text-sm font-medium text-gray-900">No screening questions</h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Add screening questions to help filter candidates during the application process.
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-10">
                <p className="text-lg font-medium text-gray-900">Job not found</p>
                <p className="mt-1 text-sm text-gray-500">
                  The job you are looking for does not exist or you do not have permission to view it.
                </p>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}