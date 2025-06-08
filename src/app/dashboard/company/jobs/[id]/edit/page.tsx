"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  useGetJobByIdQuery,
  useUpdateJobMutation,
} from "../../../../../store/services/jobsApi";
import ProtectedLayout from "@/app/components/layout/ProtectedLayout";
import DashboardLayout from "@/app/components/layout/DashboardLayout";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { toast } from "react-hot-toast";
import { JobType } from "../../../../../models/Job";
import dynamic from "next/dynamic";
import RichTextEditor from "@/app/components/RichTextEditor";

// // Dynamically import the unified rich text editor
// const UnifiedRichTextEditor = dynamic(() => import('@/app/components/UnifiedRichTextEditor'), {
//   ssr: false,
//   loading: () => <div className="h-64 w-full border border-gray-300 rounded-md flex items-center justify-center">Loading editor...</div>
// });

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const { data: job, isLoading } = useGetJobByIdQuery(id);
  const [updateJob, { isLoading: isUpdating }] = useUpdateJobMutation();

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    country: "",
    location: "",
    salary: {
      min: 0,
      max: 0,
      currency: "USD",
    },
    paymentTerms: "",
    positions: 1,
    jobType: "FULL_TIME" as JobType,
    experienceLevel: {
      min: 0,
      max: 0,
    },
    compensationDetails: "",
    replacementTerms: "",
    commissionPercentage: 0,
    commissionAmount: 0,
    description: "",
    companyDescription: "",
    sourcingGuidelines: "",
  });

  // Populate form with job data when it loads
  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title || "",
        country: job.country || "",
        location: job.location || "",
        salary: {
          min: job.salary?.min || 0,
          max: job.salary?.max || 0,
          currency: job.salary?.currency || "USD",
        },
        paymentTerms: job.paymentTerms || "",
        positions: job.positions || 1,
        jobType: job.jobType || "FULL_TIME",
        experienceLevel: {
          min: job.experienceLevel?.min || 0,
          max: job.experienceLevel?.max || 0,
        },
        compensationDetails: job.compensationDetails || "",
        replacementTerms: job.replacementTerms || "",
        commissionPercentage: job.commissionPercentage || 0,
        commissionAmount: job.commissionAmount || 0,
        description: job.description || "",
        companyDescription: job.companyDescription || "",
        sourcingGuidelines: job.sourcingGuidelines || "",
      });
    }
  }, [job]);

  // Handle input changes
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    // Handle nested properties
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...(typeof (formData as any)[parent] === "object" &&
          (formData as any)[parent] !== null
            ? (formData as any)[parent]
            : ({} as Record<string, any>)),
          [child]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // Handle number input changes
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Handle nested properties
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...(typeof (formData as any)[parent] === "object" &&
          (formData as any)[parent] !== null
            ? (formData as any)[parent]
            : ({} as Record<string, any>)),
          [child]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: parseFloat(value) || 0,
      });
    }
  };

  // Handle rich text editor changes
  const handleEditorChange = (content: string, field: string) => {
    setFormData({
      ...formData,
      [field]: content,
    });
  };

  // Calculate commission amount based on percentage and salary
  useEffect(() => {
    const avgSalary = (formData.salary.min + formData.salary.max) / 2;
    const commission = (avgSalary * formData.commissionPercentage) / 100;

    setFormData((prev) => ({
      ...prev,
      commissionAmount: commission,
    }));
  }, [formData.salary.min, formData.salary.max, formData.commissionPercentage]);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateJob({
        id: params.id as string,
        job: formData,
      }).unwrap();

      toast.success("Job updated successfully");
      router.push(`/dashboard/company/jobs/${params.id}`);
    } catch (error) {
      toast.error("Failed to update job");
      console.error("Error updating job:", error);
    }
  };

  return (
    <ProtectedLayout allowedRoles={["COMPANY"]}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                onClick={() =>
                  router.push(`/dashboard/company/jobs/${params.id}`)
                }
                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Job Details
              </button>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Edit Job
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  Update the information for this job posting. 
                </p>
              </div>

              {isLoading ? (
                <div className="flex justify-center items-center h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                </div>
              ) : (
                <div className="border-t border-gray-200">
                  <form onSubmit={handleSubmit}>
                    <div className="px-4 py-5 bg-white sm:p-6">
                      <div className="grid grid-cols-6 gap-6">
                        {/* Job Title */}
                        <div className="col-span-6 sm:col-span-4">
                          <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Job Title*
                          </label>
                          <input
                            type="text"
                            name="title"
                            id="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        <div className="col-span-6 sm:col-span-4">
                          <label
                            htmlFor="companyDescription"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Company Description*
                          </label>
                          <input
                            type="text"
                            name="companyDescription"
                            id="companyDescription"
                            value={formData.companyDescription}
                            onChange={handleInputChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Country */}
                        <div className="col-span-6 sm:col-span-3">
                          <label
                            htmlFor="country"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Country*
                          </label>
                          <input
                            type="text"
                            name="country"
                            id="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Location */}
                        <div className="col-span-6 sm:col-span-3">
                          <label
                            htmlFor="location"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Location*
                          </label>
                          <input
                            type="text"
                            name="location"
                            id="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Salary Min */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="salary.min"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Min Salary*
                          </label>
                          <input
                            type="number"
                            name="salary.min"
                            id="salary.min"
                            value={formData.salary.min}
                            onChange={handleNumberChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Salary Max */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="salary.max"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Max Salary*
                          </label>
                          <input
                            type="number"
                            name="salary.max"
                            id="salary.max"
                            value={formData.salary.max}
                            onChange={handleNumberChange}
                            required
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Currency */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="salary.currency"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Currency*
                          </label>
                          <select
                            id="salary.currency"
                            name="salary.currency"
                            value={formData.salary.currency}
                            onChange={handleInputChange}
                            required
                            className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          >
                            <option value="USD">USD - US Dollar</option>
                            <option value="EUR">EUR - Euro</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="CAD">CAD - Canadian Dollar</option>
                            <option value="AUD">AUD - Australian Dollar</option>
                            <option value="SGD">SGD - Singapore Dollar</option>
                          </select>
                        </div>

                        {/* Positions */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="positions"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Number of Positions*
                          </label>
                          <input
                            type="number"
                            name="positions"
                            id="positions"
                            value={formData.positions}
                            onChange={handleNumberChange}
                            required
                            min="1"
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Job Type */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="jobType"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Job Type*
                          </label>
                          <select
                            id="jobType"
                            name="jobType"
                            value={formData.jobType}
                            onChange={handleInputChange}
                            required
                            className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          >
                            <option value="FULL_TIME">Full Time</option>
                            <option value="PART_TIME">Part Time</option>
                            <option value="CONTRACT">Contract</option>
                            <option value="FREELANCE">Freelance</option>
                            <option value="INTERNSHIP">Internship</option>
                          </select>
                        </div>

                        {/* Experience Min */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="experienceLevel.min"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Min Experience (years)*
                          </label>
                          <input
                            type="number"
                            name="experienceLevel.min"
                            id="experienceLevel.min"
                            value={formData.experienceLevel.min}
                            onChange={handleNumberChange}
                            required
                            min="0"
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Experience Max */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="experienceLevel.max"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Max Experience (years)*
                          </label>
                          <input
                            type="number"
                            name="experienceLevel.max"
                            id="experienceLevel.max"
                            value={formData.experienceLevel.max}
                            onChange={handleNumberChange}
                            required
                            min="0"
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Commission Percentage */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="commissionPercentage"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Commission Percentage*
                          </label>
                          <input
                            type="number"
                            name="commissionPercentage"
                            id="commissionPercentage"
                            value={formData.commissionPercentage}
                            onChange={handleNumberChange}
                            required
                            step="0.01"
                            min="0"
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Commission Amount (Auto-calculated) */}
                        <div className="col-span-6 sm:col-span-2">
                          <label
                            htmlFor="commissionAmount"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Commission Amount
                          </label>
                          <input
                            type="number"
                            name="commissionAmount"
                            id="commissionAmount"
                            value={formData.commissionAmount}
                            readOnly
                            className="mt-1 bg-gray-100 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Payment Terms */}
                        <div className="col-span-6">
                          <label
                            htmlFor="paymentTerms"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Payment Terms
                          </label>
                          <textarea
                            name="paymentTerms"
                            id="paymentTerms"
                            value={formData.paymentTerms}
                            onChange={handleInputChange}
                            rows={3}
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Replacement Terms */}
                        <div className="col-span-6">
                          <label
                            htmlFor="replacementTerms"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Replacement Terms
                          </label>
                          <textarea
                            name="replacementTerms"
                            id="replacementTerms"
                            value={formData.replacementTerms}
                            onChange={handleInputChange}
                            rows={3}
                            className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                          />
                        </div>

                        {/* Job Description with Unified Editor */}
                        <div className="col-span-6">
                          <RichTextEditor
                            value={formData.description}
                            onChange={(content) =>
                              handleEditorChange(content, "description")
                            }
                            label="Job Description"
                            required={true}
                            placeholder="Enter the job description with all requirements, responsibilities, and details..."
                          />
                        </div>

                        {/* Sourcing Guidelines with Unified Editor */}
                        <div className="col-span-6">
                          <RichTextEditor
                            value={formData.sourcingGuidelines}
                            onChange={(content) =>
                              handleEditorChange(content, "sourcingGuidelines")
                            }
                            label="Sourcing Guidelines"
                            placeholder="Provide specific guidelines for recruiters on how to source candidates for this role..."
                          />
                        </div>
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                      <button
                        type="submit"
                        disabled={isUpdating}
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isUpdating ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}
