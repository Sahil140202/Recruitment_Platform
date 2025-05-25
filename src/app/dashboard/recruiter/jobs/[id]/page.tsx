"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGetJobByIdQuery } from "../../../../store/services/jobsApi";
import ProtectedLayout from "../../../../../components/layout/ProtectedLayout";
import DashboardLayout from "../../../../../components/layout/DashboardLayout";
import {
  Loader2,
  ArrowLeft,
  Building,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Clock,
  AlertCircle,
  FileText,
} from "lucide-react";
import { format } from "date-fns";
import { IJob } from "@/app/models/Job";

export default function RecruiterJobDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data: job, isLoading } = useGetJobByIdQuery(params.id);

  // Format job type for display
  const formatJobType = (jobType: string) => {
    return jobType.replace("_", " ");
  };

  // Calculate actual commission value based on salary midpoint (same as listing page)
  // Recruiter gets 40% less than the company's posted commission
  const calculateCommission = (job: IJob) => {
    const midSalary = (job.salary.min + job.salary.max) / 2;
    const recruiterCommissionPercentage = job.commissionPercentage * 0.6; // 40% less means 60% of original
    const commissionValue = midSalary * (recruiterCommissionPercentage / 100);
    return `${job.salary.currency} ${commissionValue.toLocaleString(undefined, {
      maximumFractionDigits: 0,
    })}`;
  };

  // Get the actual percentage that recruiter receives
  const getRecruiterCommissionPercentage = (job: IJob) => {
    return (job.commissionPercentage * 0.6).toFixed(1); // 40% less means 60% of original
  };

  // Format salary for display (matching the listing page)
  const formatSalary = (job: IJob) => {
    return `${
      job.salary.currency
    } ${job.salary.min.toLocaleString()} - ${job.salary.max.toLocaleString()}`;
  };

  return (
    <ProtectedLayout allowedRoles={["RECRUITER"]}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <button
                onClick={() => router.push("/dashboard/recruiter/jobs")}
                className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-900"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Jobs
              </button>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
              </div>
            ) : job ? (
              <div>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
                  <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        {job.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm text-gray-500">
                        Job Code: {job.jobCode}
                      </p>
                    </div>
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-gray-200">
                    <dl>
                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <Building className="mr-2 h-4 w-4 text-gray-400" />
                          Company
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.postedByName || "Company"}
                        </dd>
                      </div>
                      <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                          Location
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.location}, {job.country}
                        </dd>
                      </div>
                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                          Posted Date
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {format(new Date(job.postedDate), "MMMM dd, yyyy")}
                        </dd>
                      </div>
                      <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <Users className="mr-2 h-4 w-4 text-gray-400" />
                          Positions
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.positions}
                        </dd>
                      </div>
                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <DollarSign className="mr-2 h-4 w-4 text-gray-400" />
                          Salary Range
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {formatSalary(job)}
                        </dd>
                      </div>
                      <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                          Job Type
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {formatJobType(job.jobType)}
                        </dd>
                      </div>
                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <Clock className="mr-2 h-4 w-4 text-gray-400" />
                          Experience Level
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.experienceLevel.min} - {job.experienceLevel.max}{" "}
                          years
                        </dd>
                      </div>

                      {/* Commission Row - moved up for better visibility */}
                      <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500 flex items-center">
                          <DollarSign className="mr-2 h-4 w-4 text-gray-400" />
                          Commission
                        </dt>
                        <dd className="mt-1 text-sm font-bold text-green-600 sm:mt-0 sm:col-span-2">
                          {calculateCommission(job)}
                        </dd>
                      </div>

                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                          Payment Terms
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.paymentTerms || "Not specified"}
                        </dd>
                      </div>
                      <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                          Replacement Terms
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          {job.replacementTerms || "Not specified"}
                        </dd>
                      </div>
                      <div className="bg-gray-50 px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                          Description
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                          <div
                            className="prose max-w-none"
                            dangerouslySetInnerHTML={{
                              __html: job.description,
                            }}
                          />
                        </dd>
                      </div>
                      {job.sourcingGuidelines && (
                        <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                          <dt className="text-sm font-medium text-gray-500">
                            Sourcing Guidelines
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            <div
                              className="prose max-w-none"
                              dangerouslySetInnerHTML={{
                                __html: job.sourcingGuidelines,
                              }}
                            />
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>

                {/* Apply Now button */}
                <div className="flex justify-center">
                  <button
                    onClick={() =>
                      router.push(
                        `/dashboard/recruiter/jobs/${params.id}/apply`
                      )
                    }
                    className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <FileText className="mr-2 h-5 w-5" />
                    Apply Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-center items-center h-64">
                <AlertCircle className="h-8 w-8 text-red-500" />
                <p className="ml-2 text-lg text-gray-700">Job not found</p>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}
