// app/dashboard/company/jobs/[jobId]/resumes/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  useGetResumesByJobIdQuery,
  useUpdateResumeStatusMutation,
} from "../../../../../store/services/resumesApi";
import { ResumeStatus } from "@/app/constants/resumeStatus";
import ResumeStatusBadge from "@/app/components/company/ResumeStatusBadge";
import ResumeDetailModal from "@/app/components/company/ResumeDetailModal";
import {
  Loader2,
  ArrowLeft,
  Edit,
  FileQuestion,
  ChevronDown,
} from "lucide-react";
import ErrorAlert from "@/app/components/ui/ErrorAlert";
import ProtectedLayout from "@/app/components/layout/ProtectedLayout";
import DashboardLayout from "@/app/components/layout/DashboardLayout";

export default function JobResumesPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params.id as string;
  const [selectedResumeId, setSelectedResumeId] = useState<string | null>(null);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState<string | null>(
    null
  );

  const {
    data: resumesData,
    isLoading,
    isError,
    error,
  } = useGetResumesByJobIdQuery(jobId);

  const [updateResumeStatus, { isLoading: isUpdatingStatus }] =
    useUpdateResumeStatusMutation();

  // Explicitly type the resumesData to match the expected API response
  type ResumesResponse =
    | { resumes: Array<any>; jobPostedBy?: string }
    | Array<any>;
  const typedResumesData = resumesData as ResumesResponse;

  // Handle both data formats - array or object with resumes property
  const resumes = Array.isArray(typedResumesData)
    ? typedResumesData
    : typedResumesData?.resumes;
  const jobPostedBy = !Array.isArray(typedResumesData)
    ? typedResumesData?.jobPostedBy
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

  const handleStatusUpdate = async (
    resumeId: string,
    newStatus: ResumeStatus
  ) => {
    try {
      await updateResumeStatus({ id: resumeId, status: newStatus }).unwrap();
      setStatusDropdownOpen(null);
    } catch (error) {
      console.error("Failed to update status:", error);
      // You might want to show a toast notification here
    }
  };

  const toggleStatusDropdown = (resumeId: string) => {
    setStatusDropdownOpen(statusDropdownOpen === resumeId ? null : resumeId);
  };

  // Status options for dropdown
  const statusOptions = [
    {
      value: ResumeStatus.SUBMITTED,
      label: "Submitted",
      color: "text-blue-600",
    },
    {
      value: ResumeStatus.REVIEWED,
      label: "Reviewed",
      color: "text-indigo-600",
    },
    {
      value: ResumeStatus.SHORTLISTED,
      label: "Shortlisted",
      color: "text-green-600",
    },
    { value: ResumeStatus.ONHOLD, label: "On Hold", color: "text-yellow-600" },
    {
      value: ResumeStatus.INTERVIEW_IN_PROCESS,
      label: "Interview in Process",
      color: "text-orange-600",
    },
    {
      value: ResumeStatus.INTERVIEWED,
      label: "Interviewed",
      color: "text-purple-600",
    },
    {
      value: ResumeStatus.SELECTED_IN_FINAL_INTERVIEW,
      label: "Selected in Final Interview",
      color: "text-teal-600",
    },
    { value: ResumeStatus.OFFERED, label: "Offered", color: "text-cyan-600" },
    {
      value: ResumeStatus.OFFER_DECLINED,
      label: "Offer Declined",
      color: "text-rose-600",
    },
    { value: ResumeStatus.HIRED, label: "Hired", color: "text-emerald-600" },
    { value: ResumeStatus.REJECTED, label: "Rejected", color: "text-red-600" },
    {
      value: ResumeStatus.DUPLICATE,
      label: "Duplicate",
      color: "text-gray-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <span className="ml-2">Loading resumes...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorAlert
        message={(error as any)?.data?.error || "Failed to load resumes"}
      />
    );
  }

  if (!resumes || resumes.length === 0) {
    return (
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
    );
  }

  return (
    <ProtectedLayout allowedRoles={["COMPANY"]}>
      <DashboardLayout>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={handleBack}
              className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Job
            </button>

            {jobPostedBy && (
              <div className="text-sm text-gray-500">
                Job posted by:{" "}
                <span className="font-medium">{jobPostedBy}</span>
              </div>
            )}
          </div>

          <h1 className="text-2xl font-bold mb-6">
            Resumes ({resumes.length})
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
                        <div className="relative">
                          <button
                            onClick={() =>
                              toggleStatusDropdown(resume._id as string)
                            }
                            className="inline-flex items-center space-x-1 hover:bg-gray-100 rounded-md p-1"
                            disabled={isUpdatingStatus}
                          >
                            <ResumeStatusBadge
                              status={resume.status as ResumeStatus}
                            />
                            <ChevronDown className="h-3 w-3 text-gray-400" />
                          </button>

                          {statusDropdownOpen === resume._id && (
                            <div className="absolute top-full left-0 z-10 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                              <div className="py-1 max-h-64 overflow-y-auto">
                                {statusOptions.map((option) => (
                                  <button
                                    key={option.value}
                                    onClick={() =>
                                      handleStatusUpdate(
                                        resume._id as string,
                                        option.value
                                      )
                                    }
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                                      resume.status === option.value
                                        ? "bg-gray-50 font-medium"
                                        : ""
                                    } ${option.color}`}
                                    disabled={isUpdatingStatus}
                                  >
                                    {option.label}
                                    {resume.status === option.value && (
                                      <span className="ml-2 text-gray-400">
                                        ✓
                                      </span>
                                    )}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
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
