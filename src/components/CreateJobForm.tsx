'use client';

import { useState, useEffect } from 'react';
import { useCreateJobMutation } from '../app/store/services/jobsApi';
import {JobStatus} from '../constants/jobStatus'
import {JobType} from '../constants/jobType'
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

// Define types for form data
interface JobFormData {
  title: string;
  jobCode: string;
  country: string;
  location: string;
  status: 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'CLOSED';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  paymentTerms: string;
  positions: number;
  jobType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'FREELANCE' | 'INTERNSHIP';
  experienceLevel: {
    min: number;
    max: number;
  };
  compensationDetails: string;
  replacementTerms: string;
  commissionPercentage: number;
  commissionAmount: number;
  description: string;
  sourcingGuidelines: string;
}

export default function CreateJobForm() {
  const router = useRouter();
  const [createJob, { isLoading, isSuccess, error }] = useCreateJobMutation();
  
  const [formData, setFormData] = useState<JobFormData>({
    title: '',
    jobCode: '',
    country: '',
    location: '',
    status: 'DRAFT',
    salary: {
      min: 0,
      max: 0,
      currency: 'USD',
    },
    paymentTerms: '',
    positions: 1,
    jobType: 'FULL_TIME',
    experienceLevel: {
      min: 0,
      max: 0,
    },
    compensationDetails: '',
    replacementTerms: '',
    commissionPercentage: 0,
    commissionAmount: 0,
    description: '',
    sourcingGuidelines: '',
  });

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Handle nested objects
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...(typeof formData[parent as keyof JobFormData] === 'object' && !Array.isArray(formData[parent as keyof JobFormData])
            ? (formData[parent as keyof JobFormData] as object)
            : {}),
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

  // Handle number inputs
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: {
          ...(typeof formData[parent as keyof JobFormData] === 'object' && !Array.isArray(formData[parent as keyof JobFormData])
            ? (formData[parent as keyof JobFormData] as object)
            : {}),
          [child]: value === '' ? 0 : parseFloat(value),
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value === '' ? 0 : parseFloat(value),
      });
    }
  };

  // Calculate commission amount based on percentage
  useEffect(() => {
    if (formData.salary.max > 0 && formData.commissionPercentage > 0) {
      const commissionAmount = (formData.salary.max * formData.commissionPercentage) / 100;
      setFormData(prev => ({
        ...prev,
        commissionAmount
      }));
    }
  }, [formData.salary.max, formData.commissionPercentage]);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createJob({
        ...formData,
        status: formData.status as JobStatus,
        jobType: formData.jobType as JobType, // Ensure jobType matches the expected type
      }).unwrap();
      toast.success('Job created successfully!');
      router.push('/dashboard/company/jobs');
    } catch (err) {
      toast.error('Failed to create job');
      console.error('Error creating job:', err);
    }
  };

  // Effect for successful job creation
  useEffect(() => {
    if (isSuccess) {
      router.push('/dashboard/company/jobs');
    }
  }, [isSuccess, router]);

  // List of common currencies
  const currencies = ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD', 'SGD', 'AED'];

  // List of job types
  const jobTypes = [
    { value: 'FULL_TIME', label: 'Full Time' },
    { value: 'PART_TIME', label: 'Part Time' },
    { value: 'CONTRACT', label: 'Contract' },
    { value: 'FREELANCE', label: 'Freelance' },
    { value: 'INTERNSHIP', label: 'Internship' },
  ];

  // List of countries - a sample list, you may want to expand this
  const countries = [
    'United States', 'India', 'United Kingdom', 'Canada', 'Australia', 
    'Singapore', 'UAE', 'Germany', 'France', 'Remote'
  ];

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-6">Post a New Job</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Job Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Title*
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Code (Auto-generated if left empty)
            </label>
            <input
              type="text"
              name="jobCode"
              value={formData.jobCode}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        
        {/* Location */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Country*
            </label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Select a country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location*
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="City or 'Remote'"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        
        {/* Salary Range */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Salary*
            </label>
            <input
              type="number"
              name="salary.min"
              value={formData.salary.min || ''}
              onChange={handleNumberChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum Salary*
            </label>
            <input
              type="number"
              name="salary.max"
              value={formData.salary.max || ''}
              onChange={handleNumberChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Currency*
            </label>
            <select
              name="salary.currency"
              value={formData.salary.currency}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Job Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Terms
            </label>
            <input
              type="text"
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={handleChange}
              placeholder="e.g., Monthly, Bi-weekly"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Number of Positions*
            </label>
            <input
              type="number"
              name="positions"
              value={formData.positions || ''}
              onChange={handleNumberChange}
              required
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Type*
            </label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              {jobTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {/* Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Experience (Years)*
            </label>
            <input
              type="number"
              name="experienceLevel.min"
              value={formData.experienceLevel.min || ''}
              onChange={handleNumberChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum Experience (Years)*
            </label>
            <input
              type="number"
              name="experienceLevel.max"
              value={formData.experienceLevel.max || ''}
              onChange={handleNumberChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        
        {/* Compensation Details */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Compensation Details
          </label>
          <textarea
            name="compensationDetails"
            value={formData.compensationDetails}
            onChange={handleChange}
            rows={3}
            placeholder="Include details about bonuses, benefits, etc."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Replacement Terms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Replacement Terms
          </label>
          <textarea
            name="replacementTerms"
            value={formData.replacementTerms}
            onChange={handleChange}
            rows={3}
            placeholder="Specify any replacement guarantees or policies"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Commission Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Commission Percentage (%)*
            </label>
            <input
              type="number"
              name="commissionPercentage"
              value={formData.commissionPercentage || ''}
              onChange={handleNumberChange}
              required
              min="0"
              max="100"
              step="0.1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Commission Amount (Calculated)
            </label>
            <input
              type="number"
              name="commissionAmount"
              value={formData.commissionAmount || ''}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-50"
            />
          </div>
        </div>
        
        {/* Job Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Job Description*
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={6}
            placeholder="Detailed job description, responsibilities, qualifications..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Sourcing Guidelines */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sourcing Guidelines
          </label>
          <textarea
            name="sourcingGuidelines"
            value={formData.sourcingGuidelines}
            onChange={handleChange}
            rows={4}
            placeholder="Guidelines for recruiters about sourcing candidates"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        {/* Status Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Initial Status*
          </label>
          <div className="flex space-x-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="status"
                value="ACTIVE"
                checked={formData.status === 'ACTIVE'}
                onChange={handleChange}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Active (Publish immediately)</span>
            </label>
            
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="status"
                value="DRAFT"
                checked={formData.status === 'DRAFT'}
                onChange={handleChange}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">Draft</span>
            </label>
            
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {isLoading ? 'Creating...' : 'Create Job Posting'}
          </button>
        </div>
      </form>
    </div>
  );
}