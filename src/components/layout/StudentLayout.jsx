import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  BookOpen,
  BarChart3,
  UserCircle,
} from 'lucide-react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const STUDENT_NAV = [
  { to: '/student/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/student/explore', label: 'Explore Courses', icon: Compass },
  { to: '/student/my-courses', label: 'My Courses', icon: BookOpen },
  { to: '/student/progress', label: 'My Progress', icon: BarChart3 },
  { to: '/student/profile', label: 'Profile', icon: UserCircle },
];

export default function StudentLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F7F8FC]">
      <Sidebar
        items={STUDENT_NAV}
        roleLabel="Student Portal"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar role="student" onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
