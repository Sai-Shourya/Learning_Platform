import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Compass, PlayCircle } from 'lucide-react';
import CourseCard from '../../components/courses/CourseCard';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { calculateCourseProgress } from '../../utils/helpers';

export default function MyCourses() {
  const { currentUser } = useAuth();
  const { courses, getStudentEnrolments } = useLMS();
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'in-progress' | 'completed'

  const enrolledCourses = useMemo(() => {
    const enrolments = getStudentEnrolments(currentUser?.id);
    return enrolments
      .map((enr) => {
        const course = courses.find((c) => c.id === enr.courseId);
        if (!course) return null;
        const progress = calculateCourseProgress(course, enr.completedLessonIds);
        return { course, progress };
      })
      .filter(Boolean);
  }, [courses, currentUser?.id, getStudentEnrolments]);

  const inProgressList = useMemo(
    () => enrolledCourses.filter((item) => !item.progress.isCompleted),
    [enrolledCourses]
  );

  const completedList = useMemo(
    () => enrolledCourses.filter((item) => item.progress.isCompleted),
    [enrolledCourses]
  );

  const displayedList =
    activeTab === 'in-progress'
      ? inProgressList
      : activeTab === 'completed'
      ? completedList
      : enrolledCourses;

  const tabs = [
    { id: 'all', label: 'All Courses', count: enrolledCourses.length, icon: BookOpen },
    { id: 'in-progress', label: 'In Progress', count: inProgressList.length, icon: PlayCircle },
    { id: 'completed', label: 'Completed', count: completedList.length, icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">My Courses</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Track your active lessons and revisit completed courses anytime.
          </p>
        </div>

        <Link to="/student/explore">
          <Button variant="secondary" size="sm">
            <Compass className="w-4 h-4" />
            <span>Discover More</span>
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 bg-white border border-[#E5EAF2] p-1.5 rounded-2xl w-fit shadow-soft">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-[#6C4CF1] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#18243A] hover:bg-[#F7F8FC]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F0EBFF] text-[#6C4CF1]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Course Grid or Empty State */}
      {displayedList.length === 0 ? (
        <EmptyState
          icon={activeTab === 'completed' ? CheckCircle2 : BookOpen}
          tone={activeTab === 'completed' ? 'teal' : 'purple'}
          title={
            activeTab === 'completed'
              ? 'No completed courses yet'
              : activeTab === 'in-progress'
              ? 'No courses currently in progress'
              : 'No enrolled courses yet'
          }
          description={
            activeTab === 'completed'
              ? 'Complete all lessons in an enrolled course to earn your Completed badge here.'
              : 'Explore the catalog and enroll in a course to begin learning today.'
          }
          action={
            <Link to="/student/explore">
              <Button>Explore Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedList.map(({ course, progress }) => (
            <CourseCard
              key={course.id}
              course={course}
              progress={progress}
              isEnrolled
              mode="enrolled"
            />
          ))}
        </div>
      )}
    </div>
  );
}
