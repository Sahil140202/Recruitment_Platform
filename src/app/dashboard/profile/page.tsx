'use client';

import { useSelector } from 'react-redux';
import { RootState } from './../../store/index';
import ProtectedLayout from '../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import UserProfile from '../../../components/UserProfile';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?from=/dashboard/profile');
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <ProtectedLayout allowedRoles={['COMPANY', 'RECRUITER', 'ADMIN', 'INTERNAL']}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900">User Profile</h1>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
            <UserProfile />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}