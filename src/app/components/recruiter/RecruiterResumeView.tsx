// components/recruiter/RecruiterResumeView.tsx
import React, { useState, useEffect } from "react";
import { useGetResumeByIdQuery } from "@/app/store/services/resumesApi";
import { Loader2, X, Paperclip, Download, Clock } from "lucide-react";
import ResumeStatusBadge from "../company/ResumeStatusBadge";
import ResumeStatusHistory from "../company/ResumeStatusHistory";

interface RecruiterResumeViewProps {
  resumeId: string;
  onClose: () => void;
}

const RecruiterResumeView: React.FC<RecruiterResumeViewProps> = ({
  resumeId,
  onClose,
}) => {
  const {
    data: resume,
    isLoading,
    isError,
    error,
  } = useGetResumeByIdQuery(resumeId);

  // Close modal on escape key press
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  // Function to extract question text from questionId
  const getQuestionText = (questionId: any) => {
    if (typeof questionId === "object" && questionId !== null) {
      if ("question" in questionId) {
        return questionId.question;
      }
    }
    return `Question`;
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
          <div className="flex justify-center items-center h-32">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <span className="ml-2">Loading resume details...</span>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !resume) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-red-600">Error</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="text-red-500">
            {(error as any)?.data?.error || "Failed to load resume details"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">{resume.candidateName}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <span className="mr-2 text-sm font-medium text-gray-500">
              Status:
            </span>
            <ResumeStatusBadge status={resume.status} />
          </div>
          <div className="text-sm text-gray-500">
            <Clock className="inline-block h-4 w-4 mr-1" />
            Submitted on: {new Date(resume.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Resume Status History - Recruiter View */}
        <ResumeStatusHistory resume={resume} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Basic Information
            </h3>
            <dl className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-sm text-gray-900">{resume.email}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Phone</dt>
                <dd className="mt-1 text-sm text-gray-900">{resume.phone}</dd>
              </div>
              {resume.alternativePhone && (
                <div className="sm:col-span-1">
                  <dt className="text-sm font-medium text-gray-500">
                    Alternative Phone
                  </dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {resume.alternativePhone}
                  </dd>
                </div>
              )}
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Country</dt>
                <dd className="mt-1 text-sm text-gray-900">{resume.country}</dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">Location</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.location}
                </dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">
                  Qualification
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.qualification}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Career Information
            </h3>
            <dl className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">
                  Current Annual CTC
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.currentCTC}
                </dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">
                  Expected Annual CTC
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.expectedCTC}
                </dd>
              </div>
              <div className="sm:col-span-1">
                <dt className="text-sm font-medium text-gray-500">
                  Notice Period
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.noticePeriod}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-gray-500">Remarks</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {resume.remarks || "No remarks provided"}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Resume Download Section */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mt-6">
          <div className="flex items-center mb-2">
            <Paperclip className="mr-2 h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-medium text-gray-900">Resume File</h3>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-500 truncate flex-grow">
              {resume.resumeFile.split("/").pop()}
            </span>
            <a
              href={resume.resumeFile}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <Download className="mr-1 h-4 w-4" />
              Download
            </a>
          </div>
        </div>

        {/* Screening Answers */}
        {resume.screeningAnswers && resume.screeningAnswers.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Screening Questions
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              {resume.screeningAnswers.map((item, index) => (
                <div key={index} className="mb-4 last:mb-0">
                  <p className="font-medium text-gray-900">
                    {getQuestionText(item.questionId)}
                  </p>
                  <div className="mt-2 text-sm text-gray-700">
                    {item.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resume Preview */}
        <div className="mt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Resume Preview
          </h3>
          <iframe
            src={resume.resumeFile}
            className="w-full h-96 border border-gray-300 rounded-lg"
            title={`Resume for ${resume.candidateName}`}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default RecruiterResumeView;
