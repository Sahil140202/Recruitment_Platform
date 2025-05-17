'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import ProtectedLayout from '../../../../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../../../../components/layout/DashboardLayout';
import LoadingSpinner from '../../../../../../components/ui/LoadingSpinner';

import { RootState } from '../../../../../store/index';
import { 
  useGetJobByIdQuery, 
  useUpdateJobMutation 
} from '../../../../../store/services/jobsApi';

import { UserRole } from '../../../../../../constants/userRoles';
import { JobType } from '../../../../../../constants/jobType';
import { JobStatus } from '../../../../../../constants/jobStatus';

export default function AdminJobEditPage({ params }: { params: { id: string } }) {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const { id } = params;
  
  const { data: job, isLoading: isJobLoading, error: jobError } = useGetJobByIdQuery(id);
  const [updateJob, { isLoading: isUpdating }] = useUpdateJobMutation();

  // Form state
  const [formData, setFormData] = useState<any>({
    title: '',
    country: '',
    location: '',
    jobType: JobType.FULL_TIME,
    positions: 1,
    salary: {
      min: 0,
      max: 0,
      currency: 'USD'
    },
    experienceLevel: {
      min: 0,
      max: 0
    },
    commissionPercentage: 0,
    description: '',
    sourcingGuidelines: '',
    paymentTerms: '',
    replacementTerms: '',
    status: JobStatus.DRAFT
  });

  // Redirect to appropriate dashboard based on role
  useEffect(() => {
    if (user && user.role !== UserRole.ADMIN && user.role !== UserRole.INTERNAL) {
      router.push(`/dashboard/${user.role.toLowerCase()}`);
    }
  }, [user, router]);

  // Populate form when job data is loaded
  useEffect(() => {
    if (job) {
      setFormData({
        title: job.title,
        country: job.country,
        location: job.location,
        jobType: job.jobType,
        positions: job.positions,
        salary: job.salary,
        experienceLevel: job.experienceLevel,
        commissionPercentage: job.commissionPercentage,
        description: job.description,
        sourcingGuidelines: job.sourcingGuidelines || '',
        paymentTerms: job.paymentTerms || '',
        replacementTerms: job.replacementTerms || '',
        status: job.status
      });
    }
  }, [job]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Handle nested objects
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData((prev: { [x: string]: any; }) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: name === 'salary.min' || name === 'salary.max' || 
                   name === 'experienceLevel.min' || name === 'experienceLevel.max'
            ? Number(value)
            : value
        }
      }));
    } else {
      setFormData((prev: any) => ({
        ...prev,
        [name]: name === 'positions' || name === 'commissionPercentage'
          ? Number(value)
          : value
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    try {
      await updateJob({ id, job: formData }).unwrap();
      router.push(`/dashboard/admin/jobs/${id}`);
    } catch (error) {
      console.error('Failed to update job:', error);
      // TODO: Add error notification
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
                The job you're looking for could not be found or you don't have permission to edit it.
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Job: {job?.title}</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Job Information */}
              <div className="bg-white shadow sm:rounded-lg p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                      Job Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      required
                      value={formData.title}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="jobType" className="block text-sm font-medium text-gray-700">
                      Job Type
                    </label>
                    <select
                      name="jobType"
                      id="jobType"
                      value={formData.jobType}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                      {Object.values(JobType).map((type) => (
                        <option key={type} value={type}>
                          {type.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      id="country"
                      required
                      value={formData.country}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      id="location"
                      required
                      value={formData.location}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="positions" className="block text-sm font-medium text-gray-700">
                      Number of Positions
                    </label>
                    <input
                      type="number"
                      name="positions"
                      id="positions"
                      min="1"
                      required
                      value={formData.positions}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                      Job Status
                    </label>
                    <select
                      name="status"
                      id="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                      {Object.values(JobStatus).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Salary & Experience */}
              <div className="bg-white shadow sm:rounded-lg p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="salary.min" className="block text-sm font-medium text-gray-700">
                      Minimum Salary
                    </label>
                    <input
                      type="number"
                      name="salary.min"
                      id="salary.min"
                      min="0"
                      required
                      value={formData.salary.min}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="salary.max" className="block text-sm font-medium text-gray-700">
                      Maximum Salary
                    </label>
                    <input
                      type="number"
                      name="salary.max"
                      id="salary.max"
                      min="0"
                      required
                      value={formData.salary.min}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="experienceLevel.min" className="block text-sm font-medium text-gray-700">
                      Minimum Experience (Years)
                    </label>
                    <input
                      type="number"
                      name="experienceLevel.min"
                      id="experienceLevel.min"
                      min="0"
                      required
                      value={formData.experienceLevel.min}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="experienceLevel.max" className="block text-sm font-medium text-gray-700">
                      Maximum Experience (Years)
                    </label>
                    <input
                      type="number"
                      name="experienceLevel.max"
                      id="experienceLevel.max"
                      min="0"
                      required
                      value={formData.experienceLevel.max}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="commissionPercentage" className="block text-sm font-medium text-gray-700">
                      Commission Percentage
                    </label>
                    <input
                      type="number"
                      name="commissionPercentage"
                      id="commissionPercentage"
                      min="0"
                      max="100"
                      required
                      value={formData.commissionPercentage}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Description & Guidelines */}
              <div className="bg-white shadow sm:rounded-lg p-6">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                      Job Description
                    </label>
                    <textarea
                      name="description"
                      id="description"
                      rows={6}
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="sourcingGuidelines" className="block text-sm font-medium text-gray-700">
                      Sourcing Guidelines (Optional)
                    </label>
                    <textarea
                      name="sourcingGuidelines"
                      id="sourcingGuidelines"
                      rows={4}
                      value={formData.sourcingGuidelines}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Payment & Replacement Terms */}
              <div className="bg-white shadow sm:rounded-lg p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="paymentTerms" className="block text-sm font-medium text-gray-700">
                      Payment Terms (Optional)
                    </label>
                    <textarea
                      name="paymentTerms"
                      id="paymentTerms"
                      rows={4}
                      value={formData.paymentTerms}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="replacementTerms" className="block text-sm font-medium text-gray-700">
                      Replacement Terms (Optional)
                    </label>
                    <textarea
                      name="replacementTerms"
                      id="replacementTerms"
                      rows={4}
                      value={formData.replacementTerms}
                      onChange={handleInputChange}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
              
              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isUpdating ? 'Updating...' : 'Update Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}