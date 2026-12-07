import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  UserCircle,
} from 'lucide-react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const TEACHER_NAV = [
  { to: '/teacher/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/teacher/my-courses', label: 'My Courses', icon: BookOpen },
  { to: '/teacher/courses/create', label: 'Create Course', icon: PlusCircle },
  { to: '/teacher/students', label: 'Students', icon: Users },
  { to: '/teacher/profile', label: 'Profile', icon: UserCircle },
];

export default function TeacherLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F7F8FC]">
      <Sidebar
        items={TEACHER_NAV}
        roleLabel="Teacher Studio"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar role="teacher" onOpenSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
