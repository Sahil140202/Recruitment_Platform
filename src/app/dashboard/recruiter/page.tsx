'use client';

import { useSelector } from 'react-redux';
import ProtectedLayout from '../../../components/layout/ProtectedLayout';
import LogoutButton from '../../../components/LogoutButton';
import { RootState } from './../../store/index';

export default function RecruiterDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <ProtectedLayout allowedRoles={['RECRUITER']}>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Recruiter Dashboard</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <LogoutButton />
            </div>
          </div>
        </header>
        <main>
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            {/* Dashboard content goes here */}
            <div className="px-4 py-6 sm:px-0">
              <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-4">
                <p>Your recruiter dashboard content here.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}