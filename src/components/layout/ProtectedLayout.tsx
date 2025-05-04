'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from './../../app/store/index';

interface ProtectedLayoutProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export default function ProtectedLayout({ 
  children, 
  allowedRoles = ['COMPANY', 'RECRUITER', 'ADMIN', 'INTERNAL'] 
}: ProtectedLayoutProps) {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  useEffect(() => {
    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // If authenticated but not in allowed roles, redirect to appropriate dashboard
    if (user && !allowedRoles.includes(user.role)) {
      switch (user.role) {
        case 'COMPANY':
          router.push('/dashboard/company');
          break;
        case 'RECRUITER':
          router.push('/dashboard/recruiter');
          break;
        case 'ADMIN':
          router.push('/dashboard/admin');
          break;
        case 'INTERNAL':
          router.push('/dashboard/internal');
          break;
        default:
          router.push('/');
      }
    }
  }, [isAuthenticated, user, router, allowedRoles]);

  // If not authenticated, show nothing while redirecting
  if (!isAuthenticated) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // If authenticated but not in allowed roles, show nothing while redirecting
  if (user && !allowedRoles.includes(user.role)) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // If authenticated and in allowed roles, show the children
  return <>{children}</>;
}