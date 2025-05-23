// app/dashboard/internal/jobs/[id]/resumes/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useGetResumesByJobIdQuery } from "../../../../../store/services/resumesApi";
import { ResumeStatus } from "../../../../../../constants/resumeStatus";
import ResumeStatusBadge from "../../../../../../components/company/ResumeStatusBadge";
import ResumeDetailModal from "../../../../../../components/company/ResumeDetailModal";
import { Loader2, ArrowLeft, FileQuestion } from "lucide-react";
import ErrorAlert from "../../../../../../components/ui/ErrorAlert";
import ProtectedLayout from "../../../../../../components/layout/ProtectedLayout";
import DashboardLayout from "../../../../../../components/layout/DashboardLayout";

export default function InternalJobResumesPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params.id as string;
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);

  const {
    data: resumesData,
    isLoading,
    isError,
    error,
  } = useGetResumesByJobIdQuery(jobId);

  // Explicitly type the resumesData to match the expected API response
  type ResumesResponse =
    | { resumes: Array<any>; jobPostedBy?: string; jobTitle?: string }
    | Array<any>;
  const typedResumesData = resumesData as ResumesResponse;

  // Handle both data formats - array or object with resumes property
  const resumes = Array.isArray(typedResumesData)
    ? typedResumesData
    : typedResumesData?.resumes;
  const jobPostedBy = !Array.isArray(typedResumesData)
    ? typedResumesData?.jobPostedBy
    : null;
  const jobTitle = !Array.isArray(typedResumesData)
    ? typedResumesData?.jobTitle
    : null;

  const handleBack = () => {
    router.back();
  };

  const handleViewResume = (resumeId: string) => {
    setSelectedResumeId(resumeId);
  };

  const handleCloseModal = () => {
    setSelectedResumeId(null);
  };

  if (isLoading) {
    return (
      <ProtectedLayout allowedRoles={["ADMIN", "INTERNAL"]}>
        <DashboardLayout>
          <div className="flex items-center justify-center h-screen">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            <span className="ml-2">Loading resumes...</span>
          </div>
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  if (isError) {
    return (
      <ProtectedLayout allowedRoles={["ADMIN", "INTERNAL"]}>
        <DashboardLayout>
          <ErrorAlert
            message={(error as any)?.data?.error || "Failed to load resumes"}
          />
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  if (!resumes || resumes.length === 0) {
    return (
      <ProtectedLayout allowedRoles={["ADMIN", "INTERNAL"]}>
        <DashboardLayout>
          <div className="p-6">
            <button
              onClick={handleBack}
              className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </button>
            <div className="text-center py-10">
              <FileQuestion className="mx-auto h-12 w-12 text-gray-400" />
              <h2 className="text-2xl font-semibold mb-2">No Resumes Yet</h2>
              <p className="text-gray-600">
                No resumes have been submitted for this job posting yet.
              </p>
            </div>
          </div>
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout allowedRoles={["ADMIN", "INTERNAL"]}>
      <DashboardLayout>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={handleBack}
              className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Jobs
            </button>

            <div className="text-right">
              {jobTitle && (
                <div className="text-lg font-medium text-gray-900">
                  {jobTitle}
                </div>
              )}
              {jobPostedBy && (
                <div className="text-sm text-gray-500">
                  Job posted by:{" "}
                  <span className="font-medium">{jobPostedBy}</span>
                </div>
              )}
            </div>
          </div>

          <h1 className="text-2xl font-bold mb-6">
            Resume Applications ({resumes.length})
          </h1>

          <div className="bg-white shadow-md rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Candidate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact Info
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Current Role
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Experience
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      CTC
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notice Period
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted By
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted On
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {resumes.map((resume) => (
                    <tr key={resume._id as string} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {resume.candidateName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {resume.qualification}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {resume.email}
                        </div>
                        <div className="text-sm text-gray-500">
                          {resume.phone}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {resume.currentDesignation || "Not specified"}
                        </div>
                        <div className="text-sm text-gray-500">
                          {resume.currentCompany || "Not specified"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          Total: {resume.totalExperience || "Not specified"}
                        </div>
                        <div className="text-sm text-gray-500">
                          Relevant:{" "}
                          {resume.relevantExperience || "Not specified"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          Current: {resume.currentCTC}
                        </div>
                        <div className="text-sm text-gray-500">
                          Expected: {resume.expectedCTC}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {resume.noticePeriod}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {resume.submitterName || "Unknown Recruiter"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <ResumeStatusBadge
                          status={resume.status as ResumeStatus}
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(resume.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleViewResume(resume._id as string)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedResumeId && (
            <ResumeDetailModal
              resumeId={selectedResumeId}
              onClose={handleCloseModal}
            />
          )}
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}
