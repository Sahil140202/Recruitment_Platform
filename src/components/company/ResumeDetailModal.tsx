// components/company/ResumeDetailModal.tsx
import React, { useState } from 'react';
import { 
  useGetResumeByIdQuery, 
  useUpdateResumeStatusMutation 
} from '../../app/store/services/resumesApi';
import { ResumeStatus } from '../../constants/resumeStatus';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorAlert from '../ui/ErrorAlert';

interface ResumeDetailModalProps {
  resumeId: string;
  onClose: () => void;
}

const ResumeDetailModal: React.FC<ResumeDetailModalProps> = ({ resumeId, onClose }) => {
  const { data: resume, isLoading, isError } = useGetResumeByIdQuery(resumeId);
  const [updateStatus, { isLoading: isUpdating }] = useUpdateResumeStatusMutation();
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [newStatus, setNewStatus] = useState<ResumeStatus | null>(null);

  const handleUpdateStatus = async (status: ResumeStatus) => {
    setNewStatus(status);
    setShowConfirmation(true);
  };

  const confirmStatusUpdate = async () => {
    if (newStatus) {
      try {
        await updateStatus({ id: resumeId, status: newStatus }).unwrap();
        setShowConfirmation(false);
      } catch (error) {
        console.error('Failed to update status:', error);
      }
    }
  };

  const cancelStatusUpdate = () => {
    setShowConfirmation(false);
    setNewStatus(null);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (isError || !resume) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
          <ErrorAlert message="Failed to load resume details" />
          <div className="mt-4 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-4xl mx-4 my-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{resume.candidateName}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="grid grid-cols-1 gap-2">
                <div>
                  <span className="text-gray-600">Email:</span> {resume.email}
                </div>
                <div>
                  <span className="text-gray-600">Phone:</span> {resume.phone}
                </div>
                {resume.alternativePhone && (
                  <div>
                    <span className="text-gray-600">Alternative Phone:</span> {resume.alternativePhone}
                  </div>
                )}
                <div>
                  <span className="text-gray-600">Location:</span> {resume.location}, {resume.country}
                </div>
                <div>
                  <span className="text-gray-600">Qualification:</span> {resume.qualification}
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2">Employment Details</h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="grid grid-cols-1 gap-2">
                <div>
                  <span className="text-gray-600">Current CTC:</span> {resume.currentCTC}
                </div>
                <div>
                  <span className="text-gray-600">Expected CTC:</span> {resume.expectedCTC}
                </div>
                <div>
                  <span className="text-gray-600">Notice Period:</span> {resume.noticePeriod}
                </div>
                <div>
                  <span className="text-gray-600">Status:</span>
                  <span className={`ml-2 inline-flex rounded-full px-2 py-1 text-xs font-semibold
                    ${resume.status === ResumeStatus.SUBMITTED ? 'bg-blue-100 text-blue-800' : ''}
                    ${resume.status === ResumeStatus.REVIEWED ? 'bg-purple-100 text-purple-800' : ''}
                    ${resume.status === ResumeStatus.SHORTLISTED ? 'bg-green-100 text-green-800' : ''}
                    ${resume.status === ResumeStatus.ONHOLD ? 'bg-yellow-100 text-yellow-800' : ''}
                    ${resume.status === ResumeStatus.INTERVIEWED ? 'bg-indigo-100 text-indigo-800' : ''}
                    ${resume.status === ResumeStatus.HIRED ? 'bg-green-200 text-green-900' : ''}
                    ${resume.status === ResumeStatus.REJECTED ? 'bg-red-100 text-red-800' : ''}
                  `}>
                    {resume.status}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">Submitted On:</span> {new Date(resume.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {resume.remarks && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Remarks</h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <p>{resume.remarks}</p>
            </div>
          </div>
        )}
        
        {resume.screeningAnswers && resume.screeningAnswers.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Screening Questions</h3>
            <div className="bg-gray-50 p-4 rounded-md">
              <ul className="divide-y divide-gray-200">
                {resume.screeningAnswers.map((answer, index) => (
                  <li key={index} className="py-2">
                    <div className="font-medium">Question {index + 1}</div>
                    <div className="text-gray-600 mt-1">Answer: {answer.answer}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Resume File</h3>
          <div className="bg-gray-50 p-4 rounded-md">
            <a 
              href={resume.resumeFile} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              View Resume
            </a>
          </div>
        </div>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Update Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {Object.values(ResumeStatus).map((status) => (
              <button
                key={status}
                onClick={() => handleUpdateStatus(status)}
                disabled={resume.status === status || isUpdating}
                className={`px-3 py-2 rounded-md text-sm font-medium 
                  ${resume.status === status 
                    ? 'bg-gray-300 text-gray-700 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
          >
            Close
          </button>
        </div>
        
        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-md mx-4">
              <h3 className="text-lg font-bold mb-4">Confirm Status Update</h3>
              <p className="mb-4">
                Are you sure you want to update this candidate's status to <strong>{newStatus}</strong>?
              </p>
              <div className="flex justify-end space-x-2">
                <button
                  onClick={cancelStatusUpdate}
                  className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                  disabled={isUpdating}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmStatusUpdate}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  disabled={isUpdating}
                >
                  {isUpdating ? 'Updating...' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeDetailModal;