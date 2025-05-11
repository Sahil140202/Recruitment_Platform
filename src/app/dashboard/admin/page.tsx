//src/dashboard/admin/page.tsx
'use client';

import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProtectedLayout from '../../../components/layout/ProtectedLayout';
import DashboardLayout from '../../../components/layout/DashboardLayout';
import { RootState } from '../../store/index';
import { useGetAdminStatsQuery } from '../../store/services/adminApi';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { UserRole } from '../../../constants/userRoles';

export default function AdminDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  
  const { data: statsData, isLoading, error } = useGetAdminStatsQuery();

  // Redirect to appropriate dashboard based on role
  useEffect(() => {
    if (user && user.role !== UserRole.ADMIN) {
      router.push(`/dashboard/${user.role.toLowerCase()}`);
    }
  }, [user, router]);

  const statCards = [
    { 
      title: 'Total Users', 
      value: statsData?.stats.users.total || 0,
      bgColor: 'bg-blue-500',
      icon: '👥',
      link: '/dashboard/admin/users'
    },
    { 
      title: 'Companies', 
      value: statsData?.stats.users.byRole.companyPrimary || 0, // Using the new companyPrimary count
      bgColor: 'bg-green-500',
      icon: '🏢',
      link: '/dashboard/admin/users?role=COMPANY&isPrimary=true' // Modified to only show primary company accounts
    },
    { 
      title: 'Recruiters', 
      value: statsData?.stats.users.byRole.recruiter || 0,
      bgColor: 'bg-purple-500',
      icon: '👨‍💼',
      link: '/dashboard/admin/users?role=RECRUITER'
    },
    { 
      title: 'Internal Team', 
      value: statsData?.stats.users.byRole.internal || 0,
      bgColor: 'bg-yellow-500',
      icon: '🔧',
      link: '/dashboard/admin/users?role=INTERNAL'
    }
  ];

  if (isLoading) {
    return (
      <ProtectedLayout allowedRoles={['ADMIN']}>
        <DashboardLayout>
          <div className="flex items-center justify-center h-80">
            <LoadingSpinner />
          </div>
        </DashboardLayout>
      </ProtectedLayout>
    );
  }

  return (
    <ProtectedLayout allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
              <Link 
                href="/dashboard/admin/internal/new" 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Add Internal Team Member
              </Link>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
              {statCards.map((card, index) => (
                <Link href={card.link} key={index}>
                  <div className="bg-white overflow-hidden shadow rounded-lg cursor-pointer transition duration-150 ease-in-out hover:shadow-lg">
                    <div className="p-5">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 ${card.bgColor} rounded-md p-3`}>
                          <span className="h-6 w-6 text-white">{card.icon}</span>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                          <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">{card.title}</dt>
                            <dd>
                              <div className="text-lg font-medium text-gray-900">{card.value}</div>
                            </dd>
                          </dl>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Quick Links */}
            <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Quick Links
                </h3>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  <Link
                    href="/dashboard/admin/users"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Manage Users
                  </Link>
                  <Link
                    href="/dashboard/admin/jobs"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Manage Jobs
                  </Link>
                  <Link
                    href="/dashboard/admin/resumes"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Manage Resumes
                  </Link>
                  <Link
                    href="/dashboard/admin/commission"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Commission Settings
                  </Link>
                  <Link
                    href="/dashboard/admin/reports"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Reports
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Users Table */}
            <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
                <div>
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Recent Users
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    A list of recent users who joined the platform.
                  </p>
                </div>
                <Link
                  href="/dashboard/admin/users"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  View all users
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Joined
                      </th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {statsData?.recentUsers && statsData.recentUsers.length > 0 ? (
                      statsData.recentUsers.map((user) => (
                        <tr key={user._id as string}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{user.role}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.isPrimary ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                            }`}>
                              {user.isPrimary ? 'Primary' : 'Team Member'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <Link 
                              href={`/dashboard/admin/users/${user._id}`} 
                              className="text-indigo-600 hover:text-indigo-900 mr-4"
                            >
                              View
                            </Link>
                            <Link 
                              href={`/dashboard/admin/users/${user._id}/edit`} 
                              className="text-indigo-600 hover:text-indigo-900"
                            >
                              Edit
                            </Link>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                          No recent users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedLayout>
  );
}