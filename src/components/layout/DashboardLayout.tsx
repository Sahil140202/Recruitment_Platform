'use client';

import { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './../../app/store/index';
import Sidebar from './Sidebar';
import LogoutButton from '../LogoutButton';
import Link from 'next/link';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user } = useSelector((state: RootState) => state.auth);
    
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />
            
      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div>
              <Link href="/" className="text-gray-900 font-bold text-lg">
                SourcingScreen
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <>
                  <Link href={`/dashboard/profile`} className="text-gray-700 hover:text-gray-900">
                    <div className="flex items-center space-x-1">
                      <span className="w-5 h-5 inline-block">👤</span>
                      <span>{user.name || user.email || 'Account'}</span>
                    </div>
                  </Link>
                  <LogoutButton />
                </>
              )}
            </div>
          </div>
        </header>
                
        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}