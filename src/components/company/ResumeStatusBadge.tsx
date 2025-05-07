// components/company/ResumeStatusBadge.tsx
import { ResumeStatus } from '../../constants/resumeStatus';

interface ResumeStatusBadgeProps {
  status: ResumeStatus;
}

const ResumeStatusBadge: React.FC<ResumeStatusBadgeProps> = ({ status }) => {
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

  // Format status text (e.g., "SUBMITTED" to "Submitted")
  const formatStatus = (status: string) => {
    return status.charAt(0) + status.slice(1).toLowerCase();
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]}`}>
      {formatStatus(status)}
    </span>
  );
};

export default ResumeStatusBadge;