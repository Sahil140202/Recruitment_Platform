'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGetRecruiterSubmissionsQuery } from '../../../store/services/resumesApi';
import ProtectedLayout from '../../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../../components/layout/DashboardLayout';
import { Briefcase, Search, Filter, FileText, Clock, User, Loader2, Award } from 'lucide-react';
import { format } from 'date-fns';
import { ResumeStatus } from '@/app/models/Resume';

export default function RecruiterSubmissions() {
  const router = useRouter();
  const { data: submissions, isLoading } = useGetRecruiterSubmissionsQuery();
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [jobFilter, setJobFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Filter submissions based on current filter settings
  const filteredSubmissions = submissions?.filter(submission => {
    // Apply search filter (candidate name or email)
    if (searchTerm && 
        !submission.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !submission.email.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    
    // Apply job filter
    if (jobFilter && submission.jobId.toString() !== jobFilter) {
      return false;
    }
    
    // Apply status filter
    if (statusFilter && submission.status !== statusFilter) {
      return false;
    }
    
    return true;
  });
  
  // Get unique job IDs from submissions
  const uniqueJobIds = submissions ? 
    [...new Set(submissions.map(sub => sub.jobId))] : 
    [];
  
  // Get unique statuses from submissions
  const uniqueStatuses = submissions ? 
    [...new Set(submissions.map(sub => sub.status))] : 
    [];
  
  // Clear all filters
  const clearFilters = () => {
    setSearchTerm('');
    setJobFilter('');
    setStatusFilter('');
  };

  // Helper function to get status badge color
  const getStatusColor = (status: ResumeStatus) => {
    switch (status) {
      case 'SUBMITTED':
        return 'bg-blue-100 text-blue-800';
      case 'REVIEWED':
        return 'bg-purple-100 text-purple-800';
      case 'INTERVIEWED':
        return 'bg-yellow-100 text-yellow-800';
      case 'HIRED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <ProtectedLayout allowedRoles={['RECRUITER']}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">My Submissions</h1>
            
            {/* Search and filter section */}
            <div className="bg-white p-4 rounded-lg shadow mb-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Search bar */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Search by candidate name or email"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                {/* Job filter dropdown */}
                <div>
                  <select
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    value={jobFilter}
                    onChange={(e) => setJobFilter(e.target.value)}
                  >
                    <option value="">All Jobs</option>
                    {uniqueJobIds.map(jobId => (
                      <option key={jobId.toString()} value={jobId.toString()}>
                        {submissions?.find(sub => sub.jobId.toString() === jobId.toString())?.jobTitle || 'Unknown Job'}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Status dropdown */}
                <div>
                  <select
                    className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="">All Statuses</option>
                    {uniqueStatuses.map(status => (
                      <option key={status} value={status}>
                        {status.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Filter actions */}
              <div className="flex justify-end mt-4">
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Clear Filters
                </button>
              </div>
            </div>
            
            {/* Submission stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 mb-6">
              {/* Total submissions */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
                      <FileText className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Submissions</dt>
                        <dd className="text-lg font-semibold text-gray-900">{submissions?.length || 0}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Reviewed */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Reviewed</dt>
                        <dd className="text-lg font-semibold text-gray-900">
                          {submissions?.filter(s => s.status === 'REVIEWED').length || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Interviewed */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                      <User className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Interviewed</dt>
                        <dd className="text-lg font-semibold text-gray-900">
                          {submissions?.filter(s => s.status === 'INTERVIEWED').length || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Hired */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                      <Award className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Hired</dt>
                        <dd className="text-lg font-semibold text-gray-900">
                          {submissions?.filter(s => s.status === 'HIRED').length || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Rejected */}
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-red-100 rounded-md p-3">
                      <User className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Rejected</dt>
                        <dd className="text-lg font-semibold text-gray-900">
                          {submissions?.filter(s => s.status === 'REJECTED').length || 0}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Submissions list */}
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              {isLoading ? (
                <div className="flex justify-center items-center h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                </div>
              ) : filteredSubmissions && filteredSubmissions.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {filteredSubmissions.map((submission) => (
                    <li key={submission._id as string}>
                      <div className="block hover:bg-gray-50 transition duration-150">
                        <div className="px-4 py-4 sm:px-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 bg-indigo-100 rounded-md p-2">
                                <Briefcase className="h-6 w-6 text-indigo-600" />
                              </div>
                              <div className="ml-4">
                                <div className="text-lg font-semibold text-gray-900">
                                  {submission.candidateName}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {submission.email} | {submission.phone}
                                </div>
                              </div>
                            </div>
                            <div>
                              <button
                                onClick={() => router.push(`/dashboard/recruiter/submissions/${submission._id}`)}
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="flex flex-wrap gap-y-1">
                              <div className="flex items-center text-sm text-gray-500 mr-6">
                                <Briefcase className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                Job: {submission.jobTitle || 'Unknown Job'}
                              </div>
                              <div className="flex items-center text-sm text-gray-500 mr-6">
                                <Clock className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                Submitted: {submission.submittedAt ? format(new Date(submission.submittedAt), 'MMM dd, yyyy') : 'N/A'}
                              </div>
                            </div>
                            
                            {/* Job and Candidate Details */}
                            <div className="mt-2 flex flex-wrap gap-2">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                                {submission.status}
                              </span>
                              
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                Notice: {submission.noticePeriod} days
                              </span>
                              
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Current CTC: {submission.currentCTC}
                              </span>
                              
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Expected CTC: {submission.expectedCTC}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No submissions found</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {submissions && submissions.length > 0
                      ? "No submissions match your current filters. Try adjusting your search criteria."
                      : "You haven't submitted any resumes yet."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}