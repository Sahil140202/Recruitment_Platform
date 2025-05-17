"use client";

import { useState, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useGetJobByIdQuery } from "../../../../store/services/jobsApi";
import { useUploadResumeMutation } from "../../../../store/services/resumesApi";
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
  FileUp,
  Check,
  AlertCircle,
  FileQuestion,
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "react-hot-toast";

export default function RecruiterJobDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data: job, isLoading } = useGetJobByIdQuery(params.id);
  const [uploadResume, { isLoading: isUploading }] = useUploadResumeMutation();

  // Form states
  const [candidateName, setCandidateName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [alternativePhone, setAlternativePhone] = useState("");
  const [country, setCountry] = useState("");
  const [location, setLocation] = useState("");
  const [currentCTC, setCurrentCTC] = useState("");
  const [expectedCTC, setExpectedCTC] = useState("");
  const [noticePeriod, setNoticePeriod] = useState("");
  const [qualification, setQualification] = useState("");
  const [remarks, setRemarks] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Format job type for display
  const formatJobType = (jobType: string) => {
    return jobType.replace("_", " ");
  };

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  // Handle navigation to screening questions
  const handleGoToScreeningQuestions = () => {
    // Store current form data in session storage to persist between page navigations
    sessionStorage.setItem(
      "candidateFormData",
      JSON.stringify({
        candidateName,
        email,
        phone,
        alternativePhone,
        country,
        location,
        currentCTC,
        expectedCTC,
        noticePeriod,
        qualification,
        remarks,
      })
    );

    // Navigate to screening questions page
    router.push(`/dashboard/recruiter/jobs/${params.id}/screening-questions`);
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error("Please select a resume file to upload");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("jobId", params.id);
      formData.append("candidateName", candidateName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("alternativePhone", alternativePhone);
      formData.append("country", country);
      formData.append("location", location);
      formData.append("currentCTC", currentCTC);
      formData.append("expectedCTC", expectedCTC);
      formData.append("noticePeriod", noticePeriod);
      formData.append("qualification", qualification);
      formData.append("remarks", remarks);
      formData.append("resumeFile", selectedFile);

      // Get screening answers from sessionStorage if they exist
      const screeningAnswers = sessionStorage.getItem("screeningAnswers");
      if (screeningAnswers) {
        const parsedAnswers = JSON.parse(screeningAnswers);
        Object.entries(parsedAnswers).forEach(([questionId, answer]) => {
          formData.append(`screeningAnswer_${questionId}`, answer as string);
        });
      }

      await uploadResume(formData).unwrap();
      toast.success("Resume uploaded successfully");
      setSubmitSuccess(true);

      // Reset form
      setCandidateName("");
      setEmail("");
      setPhone("");
      setAlternativePhone("");
      setCountry("");
      setLocation("");
      setCurrentCTC("");
      setExpectedCTC("");
      setNoticePeriod("");
      setQualification("");
      setRemarks("");
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Clear stored screening answers
      sessionStorage.removeItem("screeningAnswers");
      sessionStorage.removeItem("candidateFormData");

      // After 3 seconds, hide the success message
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Resume upload error:", error);
      toast.error("Failed to upload resume. Please try again.");
    }
  };

  // Load saved form data if it exists
  useState(() => {
    const savedFormData = sessionStorage.getItem("candidateFormData");
    if (savedFormData) {
      const formData = JSON.parse(savedFormData);
      setCandidateName(formData.candidateName || "");
      setEmail(formData.email || "");
      setPhone(formData.phone || "");
      setAlternativePhone(formData.alternativePhone || "");
      setCountry(formData.country || "");
      setLocation(formData.location || "");
      setCurrentCTC(formData.currentCTC || "");
      setExpectedCTC(formData.expectedCTC || "");
      setNoticePeriod(formData.noticePeriod || "");
      setQualification(formData.qualification || "");
      setRemarks(formData.remarks || "");
    }
  }, []);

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
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Job Details Section */}
                <div className="lg:col-span-2">
                  <div className="bg-white shadow overflow-hidden sm:rounded-lg">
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
                            {job.salary.currency}{" "}
                            {job.salary.min.toLocaleString()} -{" "}
                            {job.salary.max.toLocaleString()}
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
                            {job.experienceLevel.min} -{" "}
                            {job.experienceLevel.max} years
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
                        <div className="bg-white px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                          <dt className="text-sm font-medium text-gray-500">
                            Commission
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {job.salary.currency}{" "}
                            {job.commissionAmount.toLocaleString()}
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
                </div>

                {/* Resume Upload Form */}
                <div className="lg:col-span-1">
                  <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Submit Candidate Resume
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Complete all required fields below
                      </p>
                    </div>
                    <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                      {submitSuccess ? (
                        <div className="rounded-md bg-green-50 p-4 mb-4">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <Check className="h-5 w-5 text-green-400" />
                            </div>
                            <div className="ml-3">
                              <h3 className="text-sm font-medium text-green-800">
                                Resume submitted successfully
                              </h3>
                              <div className="mt-2 text-sm text-green-700">
                                <p>
                                  Your candidate resume has been submitted for
                                  this job position.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : null}

                      <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Candidate Name */}
                        <div>
                          <label
                            htmlFor="candidateName"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Candidate Name{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="candidateName"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={candidateName}
                            onChange={(e) => setCandidateName(e.target.value)}
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Phone <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>

                        {/* Alternative Phone */}
                        <div>
                          <label
                            htmlFor="alternativePhone"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Alternative Phone
                          </label>
                          <input
                            type="tel"
                            id="alternativePhone"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            value={alternativePhone}
                            onChange={(e) =>
                              setAlternativePhone(e.target.value)
                            }
                          />
                        </div>

                        {/* Country */}
                        <div>
                          <label
                            htmlFor="country"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Country <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="country"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                          />
                        </div>

                        {/* Location */}
                        <div>
                          <label
                            htmlFor="location"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Location <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="location"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                          />
                        </div>

                        {/* Current and Expected CTC */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Current CTC */}
                          <div>
                            <label
                              htmlFor="currentCTC"
                              className="block text-sm font-medium text-gray-700"
                            >
                              Current CTC{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              id="currentCTC"
                              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                              required
                              value={currentCTC}
                              onChange={(e) => setCurrentCTC(e.target.value)}
                            />
                          </div>

                          {/* Expected CTC */}
                          <div>
                            <label
                              htmlFor="expectedCTC"
                              className="block text-sm font-medium text-gray-700"
                            >
                              Expected CTC{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              id="expectedCTC"
                              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                              required
                              value={expectedCTC}
                              onChange={(e) => setExpectedCTC(e.target.value)}
                            />
                          </div>
                        </div>

                        {/* Notice Period */}
                        <div>
                          <label
                            htmlFor="noticePeriod"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Notice Period{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="noticePeriod"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={noticePeriod}
                            onChange={(e) => setNoticePeriod(e.target.value)}
                          />
                        </div>

                        {/* Qualification */}
                        <div>
                          <label
                            htmlFor="qualification"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Qualification{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="qualification"
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                            value={qualification}
                            onChange={(e) => setQualification(e.target.value)}
                          />
                        </div>

                        {/* Remarks */}
                        <div>
                          <label
                            htmlFor="remarks"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Remarks
                          </label>
                          <textarea
                            id="remarks"
                            rows={3}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                          />
                        </div>

                        {/* Resume Upload */}
                        <div>
                          <label
                            htmlFor="resume"
                            className="block text-sm font-medium text-gray-700"
                          >
                            Upload Resume{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="file"
                            id="resume"
                            accept=".pdf,.doc,.docx"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                          />
                          {selectedFile && (
                            <p className="mt-2 text-sm text-gray-500">
                              Selected file: {selectedFile.name}
                            </p>
                          )}
                        </div>

                        {/* Go to Screening Questions Button */}
                        {job.screeningQuestions &&
                          job.screeningQuestions.length > 0 && (
                            <div className="mt-6">
                              <button
                                type="button"
                                onClick={handleGoToScreeningQuestions}
                                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                              >
                                <FileQuestion className="mr-2 h-4 w-4" />
                                Go to Screening Questions
                              </button>
                            </div>
                          )}

                        {/* Submit Button */}
                        <div className="mt-6">
                          <button
                            type="submit"
                            className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                              isUploading ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                            disabled={isUploading}
                          >
                            {isUploading ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                              </>
                            ) : (
                              <>
                                <FileUp className="mr-2 h-4 w-4" />
                                Submit Resume
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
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
