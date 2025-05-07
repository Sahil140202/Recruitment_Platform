// components/company/ResumeDetailModal.tsx
import { useState, useEffect } from 'react';
import { useGetResumeByIdQuery, useUpdateResumeStatusMutation, useAddResumeNoteMutation } from '../../app/store/services/resumesApi';
import { ResumeStatus } from '../../constants/resumeStatus';
import { X, FileText, Download, Loader2 } from 'lucide-react';

interface ResumeDetailModalProps {
  resumeId: string;
  onClose: () => void;
}

const ResumeDetailModal: React.FC<ResumeDetailModalProps> = ({ resumeId, onClose }) => {
  const { data: resume, isLoading, isError } = useGetResumeByIdQuery(resumeId);
  const [updateStatus, { isLoading: isUpdating }] = useUpdateResumeStatusMutation();
  const [addNote, { isLoading: isAddingNote }] = useAddResumeNoteMutation();
  const [note, setNote] = useState('');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Close modal on escape key press
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleStatusChange = async (status: ResumeStatus) => {
    try {
      await updateStatus({ id: resumeId, status }).unwrap();
      setShowStatusDropdown(false);
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    
    try {
      await addNote({ id: resumeId, note }).unwrap();
      setNote('');
    } catch (error) {
      console.error('Failed to add note:', error);
    }
  };

  // Status badge colors
  const statusColors = {
    SUBMITTED: 'bg-blue-100 text-blue-800',
    REVIEWED: 'bg-indigo-100 text-indigo-800',
    SHORTLISTED: 'bg-green-100 text-green-800',
    ONHOLD: 'bg-yellow-100 text-yellow-800',
    INTERVIEWED: 'bg-purple-100 text-purple-800',
    HIRED: 'bg-emerald-100 text-emerald-800',
    REJECTED: 'bg-red-100 text-red-800',
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !resume) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-4xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Error</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
          </div>
          <p className="text-red-500">Failed to load resume details.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{resume.candidateName}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div className="relative">
                <span className="font-medium mr-2">Status:</span>
                <button 
                  onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColors[resume.status as keyof typeof statusColors]}`}
                >
                  {resume.status.charAt(0) + resume.status.slice(1).toLowerCase()}
                  <svg
                    className="ml-2 h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    ></path>
                  </svg>
                </button>
                
                {showStatusDropdown && (
                  <div className="absolute mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                    <div
                      className="py-1"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="options-menu"
                    >
                      {Object.values(ResumeStatus).map((status) => (
                        <button
                          key={status}
                          onClick={() => handleStatusChange(status as ResumeStatus)}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {status.charAt(0) + status.slice(1).toLowerCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <a 
                href={resume.resumeFile} 
                download 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-indigo-600 hover:text-indigo-900"
              >
                <Download className="h-5 w-5 mr-1" />
                Download Resume
              </a>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-500">Email</p>
                <p className="mt-1">{resume.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Phone</p>
                <p className="mt-1">{resume.phone}</p>
              </div>
              {resume.alternativePhone && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Alternative Phone</p>
                  <p className="mt-1">{resume.alternativePhone}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-gray-500">Location</p>
                <p className="mt-1">{resume.location}, {resume.country}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Current CTC</p>
                <p className="mt-1">{resume.currentCTC}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Expected CTC</p>
                <p className="mt-1">{resume.expectedCTC}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Notice Period</p>
                <p className="mt-1">{resume.noticePeriod}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Qualification</p>
                <p className="mt-1">{resume.qualification}</p>
              </div>
            </div>
            
            {resume.remarks && (
              <div>
                <p className="text-sm font-medium text-gray-500">Remarks</p>
                <p className="mt-1">{resume.remarks}</p>
              </div>
            )}
            
            {resume.screeningAnswers && resume.screeningAnswers.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Screening Questions</h3>
                <div className="bg-gray-50 p-4 rounded-md">
                  {resume.screeningAnswers.map((item, index) => (
                    <div key={index} className="mb-4 last:mb-0">
                      <p className="font-medium">
                        {typeof item.questionId === 'object' && 'question' in item.questionId
                          ? String(item.questionId.question)
                          : `Question ${index + 1}`}
                      </p>
                      <p className="mt-1 text-gray-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="col-span-1">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Notes</h3>
            <form onSubmit={handleAddNote} className="mb-4">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 h-24 resize-none"
                placeholder="Add a note..."
              ></textarea>
              <button
                type="submit"
                disabled={isAddingNote || !note.trim()}
                className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-indigo-300"
              >
                {isAddingNote ? (
                  <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                ) : (
                  'Add Note'
                )}
              </button>
            </form>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {resume.notes && resume.notes.length > 0 ? (
                resume.notes.map((noteItem, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm">{noteItem.note}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(noteItem.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No notes yet</p>
              )}
            </div>
          </div>
        </div>
        
        <iframe
          src={resume.resumeFile}
          className="w-full h-96 border border-gray-300 rounded-lg"
          title={`Resume for ${resume.candidateName}`}
        ></iframe>
      </div>
    </div>
  );
};

export default ResumeDetailModal;