// 'use client';

// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { useSelector } from 'react-redux';
// import { RootState } from './../../app/store/index';

// interface SidebarLink {
//   path: string;
//   label: string;
//   icon: string; // Class name for icon (you can use Heroicons or other icon libraries)
// }

// export default function Sidebar() {
//   const pathname = usePathname();
//   const { user } = useSelector((state: RootState) => state.auth);
  
//   if (!user) return null;
  
//   // Role-specific links
//   const roleSpecificLinks: Record<string, SidebarLink[]> = {
//     'COMPANY': [
//       {
//         path: '/dashboard/company',
//         label: 'Dashboard',
//         icon: 'dashboard'
//       },
//       {
//         path: '/dashboard/company/jobs',
//         label: 'My Jobs',
//         icon: 'briefcase'
//       }
//     ],
//     'RECRUITER': [
//       {
//         path: '/dashboard/recruiter',
//         label: 'Dashboard',
//         icon: 'dashboard'
//       },
//       {
//         path: '/dashboard/recruiter/jobs',
//         label: 'Jobs',
//         icon: 'briefcase'
//       },
//       {
//         path: '/dashboard/recruiter/submissions',
//         label: 'My Submissions',
//         icon: 'user-circle'
//       }
//     ],
//     'ADMIN': [
//       {
//         path: '/dashboard/admin',
//         label: 'Dashboard',
//         icon: 'dashboard'
//       },
//       {
//         path: '/dashboard/admin/users',
//         label: 'Users',
//         icon: 'users'
//       },
//       {
//         path: '/dashboard/admin/jobs',
//         label: 'Jobs',
//         icon: 'briefcase'
//       },
//       {
//         path: '/dashboard/admin/submissions',
//         label: 'Submissions',
//         icon: 'user-circle'
//       },
//     ],
//     'INTERNAL': [
//       {
//         path: '/dashboard/internal',
//         label: 'Dashboard',
//         icon: 'dashboard'
//       },
//       {
//         path: '/dashboard/internal/jobs',
//         label: 'Jobs',
//         icon: 'briefcase'
//       },
//       {
//         path: '/dashboard/internal/submissions',
//         label: 'Submissions',
//         icon: 'user-circle'
//       },
//       {
//         path: '/dashboard/internal/reports',
//         label: 'Reports',
//         icon: 'chart-bar'
//       }
//     ]
//   };

//   // Get links based on user role
//   const links = roleSpecificLinks[user.role] || [];

//   return (
//     <div className="h-full bg-gray-800 text-white w-64 flex-shrink-0">
//       <div className="p-4 border-b border-gray-700">
//         <h2 className="text-xl font-bold">{user.role.charAt(0) + user.role.slice(1).toLowerCase()} Portal</h2>
//       </div>
//       <nav className="mt-5">
//         <ul className="space-y-2">
//           {links.map((link) => (
//             <li key={link.path}>
//               <Link href={link.path}>
//                 <div
//                   className={`flex items-center px-4 py-3 hover:bg-gray-700 transition-colors ${
//                     pathname === link.path ? 'bg-gray-700' : ''
//                   }`}
//                 >
//                   <span className={`mr-3 w-5 h-5 inline-block ${link.icon}`}>
//                     {/* You can replace this with an actual icon component */}
//                     {link.icon === 'dashboard' && '📊'}
//                     {link.icon === 'users' && '👥'}
//                     {link.icon === 'user-circle' && '👤'}
//                     {link.icon === 'briefcase' && '💼'}
//                     {link.icon === 'cog' && '⚙️'}
//                     {link.icon === 'chart-bar' && '📈'}
//                   </span>
//                   <span>{link.label}</span>
//                 </div>
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   );
// }


'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from './../../app/store/index';
import { useState } from 'react';

interface SidebarLink {
  path: string;
  label: string;
  icon: string;
}

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useSelector((state: RootState) => state.auth);
  const [isOpen, setIsOpen] = useState(false);

  if (!user) return null;

  const toggleSidebar = () => setIsOpen(!isOpen);

  const roleSpecificLinks: Record<string, SidebarLink[]> = {
    'COMPANY': [
      { path: '/dashboard/company', label: 'Dashboard', icon: 'dashboard' },
      { path: '/dashboard/company/jobs', label: 'My Jobs', icon: 'briefcase' }
    ],
    'RECRUITER': [
      { path: '/dashboard/recruiter', label: 'Dashboard', icon: 'dashboard' },
      { path: '/dashboard/recruiter/jobs', label: 'Jobs', icon: 'briefcase' },
      { path: '/dashboard/recruiter/submissions', label: 'My Submissions', icon: 'user-circle' }
    ],
    'ADMIN': [
      { path: '/dashboard/admin', label: 'Dashboard', icon: 'dashboard' },
      { path: '/dashboard/admin/users', label: 'Users', icon: 'users' },
      { path: '/dashboard/admin/jobs', label: 'Jobs', icon: 'briefcase' },
      { path: '/dashboard/admin/submissions', label: 'Submissions', icon: 'user-circle' },
    ],
    'INTERNAL': [
      { path: '/dashboard/internal', label: 'Dashboard', icon: 'dashboard' },
      { path: '/dashboard/internal/jobs', label: 'Jobs', icon: 'briefcase' },
      { path: '/dashboard/internal/submissions', label: 'Submissions', icon: 'user-circle' },
      { path: '/dashboard/internal/reports', label: 'Reports', icon: 'chart-bar' }
    ]
  };

  const links = roleSpecificLinks[user.role] || [];

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded focus:outline-none"
        onClick={toggleSidebar}
      >
        ☰
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gray-800 text-white w-64 z-50 transform transition-transform duration-300 ease-in-out 
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 md:static md:flex-shrink-0`}
      >
        <div className="p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">
            {user.role.charAt(0) + user.role.slice(1).toLowerCase()} Portal
          </h2>
        </div>
        <nav className="mt-5">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.path}>
                <Link href={link.path} onClick={() => setIsOpen(false)}>
                  <div
                    className={`flex items-center px-4 py-3 hover:bg-gray-700 transition-colors ${
                      pathname === link.path ? 'bg-gray-700' : ''
                    }`}
                  >
                    <span className="mr-3 w-5 h-5 inline-block">
                      {link.icon === 'dashboard' && '📊'}
                      {link.icon === 'users' && '👥'}
                      {link.icon === 'user-circle' && '👤'}
                      {link.icon === 'briefcase' && '💼'}
                      {link.icon === 'cog' && '⚙️'}
                      {link.icon === 'chart-bar' && '📈'}
                    </span>
                    <span>{link.label}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
