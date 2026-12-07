import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Edit3,
  FileText,
  Layers,
  PlusCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import ActivityList from '../../components/dashboard/ActivityList';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { formatDate, getDifficultyStyle } from '../../utils/helpers';

export default function TeacherDashboard() {
  const { currentUser } = useAuth();
  const { courses, enrolments, activities, getCourseEnrolmentCount } = useLMS();

  const teacherCourses = useMemo(() => {
    const owned = courses.filter((c) => c.teacherId === currentUser?.id);
    return owned;
  }, [courses, currentUser?.id]);

  const stats = useMemo(() => {
    const courseIds = new Set(teacherCourses.map((c) => c.id));
    const totalCourses = teacherCourses.length;
    const totalLessons = teacherCourses.reduce((sum, c) => sum + (c.lessons?.length || 0), 0);
    const courseEnrolments = enrolments.filter((e) => courseIds.has(e.courseId));
    const uniqueStudents = new Set(courseEnrolments.map((e) => e.studentId)).size;
    const totalEnrolmentsDisplay = teacherCourses.reduce(
      (sum, c) => sum + getCourseEnrolmentCount(c),
      0
    );

    return {
      totalCourses,
      uniqueStudents,
      totalLessons,
      totalEnrolmentsDisplay,
    };
  }, [enrolments, getCourseEnrolmentCount, teacherCourses]);

  const teacherActivities = useMemo(
    () => activities.filter((a) => a.audience === 'teacher').slice(0, 6),
    [activities]
  );

  return (
    <div className="space-y-8">
      {/* Teacher Greeting Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#18243A] via-[#312465] to-[#6C4CF1] p-6 sm:p-8 text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-[#0FAF9A]/20 blur-xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0FAF9A]" />
            <span>Instructor Studio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, Professor!
          </h1>
          <p className="text-sm sm:text-base text-white/80 mt-1">
            Here&apos;s what&apos;s happening with your courses.
          </p>
        </div>

        <div className="relative z-10">
          <Link to="/teacher/courses/create">
            <Button variant="teal" size="lg">
              <PlusCircle className="w-5 h-5" />
              <span>Create New Course</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={BookOpen}
          label="Total Courses Created"
          value={stats.totalCourses}
          subtext="Published on LearnSpace"
          tone="purple"
        />
        <StatCard
          icon={Users}
          label="Total Students"
          value={stats.uniqueStudents}
          subtext="Active tracked learners"
          tone="teal"
        />
        <StatCard
          icon={FileText}
          label="Total Lessons"
          value={stats.totalLessons}
          subtext="Across your curricula"
          tone="sky"
        />
        <StatCard
          icon={Layers}
          label="Total Course Enrolments"
          value={stats.totalEnrolmentsDisplay.toLocaleString()}
          subtext="Cumulative platform reach"
          tone="coral"
        />
      </div>

      {/* My Courses & Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#18243A]">My Courses</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Manage lessons, update syllabi, and monitor student progress
              </p>
            </div>
            <Link
              to="/teacher/my-courses"
              className="text-sm font-bold text-[#6C4CF1] hover:underline"
            >
              View All
            </Link>
          </div>

          {teacherCourses.length === 0 ? (
            <EmptyState
              icon={PlusCircle}
              title="Create your first course"
              description="Share your expertise with learners by creating a structured course with interactive lessons."
              action={
                <Link to="/teacher/courses/create">
                  <Button>Create New Course</Button>
                </Link>
              }
            />
          ) : (
            <div className="space-y-4">
              {teacherCourses.map((course) => {
                const diff = getDifficultyStyle(course.difficulty);
                const studentCount = enrolments.filter((e) => e.courseId === course.id).length;

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl bg-white border border-[#E5EAF2] p-4 sm:p-5 shadow-soft card-hover flex flex-col sm:flex-row gap-5"
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full sm:w-44 h-36 sm:h-32 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${diff.bg} ${diff.text}`}>
                            {course.difficulty}
                          </span>
                          <span className="text-xs text-[#64748B] inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(course.createdAt)}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[#18243A]">
                          {course.title}
                        </h3>
                        <p className="text-xs text-[#64748B] mt-1 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5EAF2]/80">
                        <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B]">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5 text-[#6C4CF1]" />
                            {course.lessons.length} lessons
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#0FAF9A]" />
                            {studentCount} enrolled
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Link to={`/teacher/courses/${course.id}/edit`}>
                            <Button variant="outline" size="sm">
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit Course</span>
                            </Button>
                          </Link>
                          <Link to={`/teacher/courses/${course.id}`}>
                            <Button variant="secondary" size="sm">
                              Manage Lessons
                            </Button>
                          </Link>
                          <Link to={`/teacher/students?course=${course.id}`}>
                            <Button variant="ghost" size="sm">
                              View Students
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="xl:col-span-4">
          <div className="rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-extrabold text-[#18243A]">Recent Activity</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F0EBFF] text-[#6C4CF1] text-[11px] font-bold">
                Live
              </span>
            </div>
            <ActivityList items={teacherActivities} />
          </div>
        </div>
      </div>
    </div>
  );
}
