// components/company/ResumeStatusBadge.tsx
import React from 'react';
import { ResumeStatus } from '../../constants/resumeStatus';

interface ResumeStatusBadgeProps {
  status: ResumeStatus;
}

const ResumeStatusBadge: React.FC<ResumeStatusBadgeProps> = ({ status }) => {
  let bgColor: string;
  let textColor: string;

  switch (status) {
    case ResumeStatus.SUBMITTED:
      bgColor = 'bg-blue-100';
      textColor = 'text-blue-800';
      break;
    case ResumeStatus.REVIEWED:
      bgColor = 'bg-purple-100';
      textColor = 'text-purple-800';
      break;
    case ResumeStatus.SHORTLISTED:
      bgColor = 'bg-green-100';
      textColor = 'text-green-800';
      break;
    case ResumeStatus.ONHOLD:
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      break;
    case ResumeStatus.INTERVIEWED:
      bgColor = 'bg-indigo-100';
      textColor = 'text-indigo-800';
      break;
    case ResumeStatus.HIRED:
      bgColor = 'bg-green-200';
      textColor = 'text-green-900';
      break;
    case ResumeStatus.REJECTED:
      bgColor = 'bg-red-100';
      textColor = 'text-red-800';
      break;
    default:
      bgColor = 'bg-gray-100';
      textColor = 'text-gray-800';
  }

  return (
    <span
      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${bgColor} ${textColor}`}
    >
      {status.replace('_', ' ')}
    </span>
  );
};

export default ResumeStatusBadge;