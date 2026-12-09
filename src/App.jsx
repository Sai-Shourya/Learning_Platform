import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { LMSProvider } from './context/LMSContext';
import ProtectedRoute from './routes/ProtectedRoute';

import StudentLayout from './components/layout/StudentLayout';
import TeacherLayout from './components/layout/TeacherLayout';

import Login from './pages/public/Login';
import Signup from './pages/public/Signup';

import StudentDashboard from './pages/student/Dashboard';
import ExploreCourses from './pages/student/ExploreCourses';
import CourseDetails from './pages/student/CourseDetails';
import MyCourses from './pages/student/MyCourses';
import LessonViewer from './pages/student/LessonViewer';
import StudentProgress from './pages/student/Progress';
import StudentProfile from './pages/student/Profile';

import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherMyCourses from './pages/teacher/MyCourses';
import CreateCourse from './pages/teacher/CreateCourse';
import EditCourse from './pages/teacher/EditCourse';
import CourseManagement from './pages/teacher/CourseManagement';
import AddLesson from './pages/teacher/AddLesson';
import EditLesson from './pages/teacher/EditLesson';
import EnrolledStudents from './pages/teacher/Students';
import StudentDetails from './pages/teacher/StudentDetails';
import TeacherProfile from './pages/teacher/Profile';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <LMSProvider>
          <BrowserRouter
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/role-selection" element={<Signup />} />

              {/* Distraction-Free Lesson Learning Interface */}
              <Route
                path="/student/courses/:courseId/lessons/:lessonId"
                element={
                  <ProtectedRoute allowedRole="student">
                    <LessonViewer />
                  </ProtectedRoute>
                }
              />

              {/* Student Portal */}
              <Route
                path="/student"
                element={
                  <ProtectedRoute allowedRole="student">
                    <StudentLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="explore" element={<ExploreCourses />} />
                <Route path="courses/:courseId" element={<CourseDetails />} />
                <Route path="my-courses" element={<MyCourses />} />
                <Route path="progress" element={<StudentProgress />} />
                <Route path="profile" element={<StudentProfile />} />
              </Route>

              {/* Teacher Studio */}
              <Route
                path="/teacher"
                element={
                  <ProtectedRoute allowedRole="teacher">
                    <TeacherLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<TeacherDashboard />} />
                <Route path="my-courses" element={<TeacherMyCourses />} />
                <Route path="courses/create" element={<CreateCourse />} />
                <Route path="courses/:courseId/edit" element={<EditCourse />} />
                <Route path="courses/:courseId" element={<CourseManagement />} />
                <Route path="courses/:courseId/lessons/create" element={<AddLesson />} />
                <Route path="courses/:courseId/lessons/:lessonId/edit" element={<EditLesson />} />
                <Route path="students" element={<EnrolledStudents />} />
                <Route path="students/:studentId" element={<StudentDetails />} />
                <Route path="profile" element={<TeacherProfile />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </LMSProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
