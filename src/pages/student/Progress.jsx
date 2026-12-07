import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Compass,
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import { LessonCompletionDonut } from '../../components/dashboard/ProgressChart';
import ProgressBar from '../../components/common/ProgressBar';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { calculateCourseProgress } from '../../utils/helpers';

export default function StudentProgress() {
  const { currentUser } = useAuth();
  const { courses, getStudentEnrolments } = useLMS();

  const courseBreakdown = useMemo(() => {
    const enrolments = getStudentEnrolments(currentUser?.id);
    return enrolments
      .map((enr) => {
        const course = courses.find((c) => c.id === enr.courseId);
        if (!course) return null;
        const progress = calculateCourseProgress(course, enr.completedLessonIds);
        return { course, progress, enrolment: enr };
      })
      .filter(Boolean);
  }, [courses, currentUser?.id, getStudentEnrolments]);

  const totals = useMemo(() => {
    const totalCourses = courseBreakdown.length;
    const completedCourses = courseBreakdown.filter((item) => item.progress.isCompleted).length;
    const lessonsCompleted = courseBreakdown.reduce(
      (sum, item) => sum + item.progress.completed,
      0
    );
    const totalLessons = courseBreakdown.reduce((sum, item) => sum + item.progress.total, 0);
    const pendingLessons = Math.max(0, totalLessons - lessonsCompleted);
    const overallProgress =
      totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;

    return {
      totalCourses,
      completedCourses,
      lessonsCompleted,
      pendingLessons,
      overallProgress,
    };
  }, [courseBreakdown]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">My Progress</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Real-time breakdown of your completed lessons and milestones across all courses.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={BookOpen}
          label="Total Courses Enrolled"
          value={totals.totalCourses}
          subtext="Active & completed courses"
          tone="purple"
        />
        <StatCard
          icon={Award}
          label="Completed Courses"
          value={totals.completedCourses}
          subtext="100% finished"
          tone="teal"
        />
        <StatCard
          icon={CheckCircle2}
          label="Lessons Completed"
          value={totals.lessonsCompleted}
          subtext={`${totals.pendingLessons} lessons remaining`}
          tone="sky"
        />
        <StatCard
          icon={TrendingUp}
          label="Overall Progress"
          value={`${totals.overallProgress}%`}
          subtext="Calculated across all curricula"
          tone="coral"
        />
      </div>

      {courseBreakdown.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No progress data yet"
          description="Enroll in your first course to unlock detailed lesson completion charts and milestones."
          action={
            <Link to="/student/explore">
              <Button>Explore Courses</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Donut Chart Card */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#18243A]">Lesson Breakdown</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Completed vs. pending lessons
              </p>
            </div>

            <LessonCompletionDonut
              completed={totals.lessonsCompleted}
              pending={totals.pendingLessons}
            />

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E5EAF2]">
              <div className="rounded-xl bg-[#E5F8F4] p-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0FAF9A]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0FAF9A]" />
                  Completed
                </div>
                <p className="text-xl font-extrabold text-[#18243A] mt-1">
                  {totals.lessonsCompleted}
                </p>
              </div>
              <div className="rounded-xl bg-[#F0EBFF] p-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#6C4CF1]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6C4CF1]" />
                  Pending
                </div>
                <p className="text-xl font-extrabold text-[#18243A] mt-1">
                  {totals.pendingLessons}
                </p>
              </div>
            </div>
          </div>

          {/* Course-wise Progress List */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#18243A]">Course-Wise Progress</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Jump directly into any course to finish remaining lessons
              </p>
            </div>

            <div className="space-y-4">
              {courseBreakdown.map(({ course, progress }) => {
                const firstLesson = course.lessons?.[0];
                const targetUrl = firstLesson
                  ? `/student/courses/${course.id}/lessons/${firstLesson.id}`
                  : `/student/courses/${course.id}`;

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-[#E5EAF2] p-4 hover:border-[#DDD3FE] transition-colors flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full sm:w-28 h-24 sm:h-20 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/student/courses/${course.id}`}
                            className="text-sm sm:text-base font-bold text-[#18243A] hover:text-[#6C4CF1] transition-colors"
                          >
                            {course.title}
                          </Link>
                          <p className="text-xs text-[#64748B]">{course.teacherName}</p>
                        </div>
                        <span
                          className={`text-sm font-extrabold shrink-0 ${
                            progress.isCompleted ? 'text-[#0FAF9A]' : 'text-[#6C4CF1]'
                          }`}
                        >
                          {progress.percentage}%
                        </span>
                      </div>

                      <ProgressBar
                        value={progress.percentage}
                        color={progress.isCompleted ? 'teal' : 'purple'}
                      />

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#64748B] font-medium">
                          {progress.completed} of {progress.total} lessons completed
                        </span>
                        <Link
                          to={targetUrl}
                          className="inline-flex items-center gap-1 font-bold text-[#6C4CF1] hover:underline"
                        >
                          <span>{progress.isCompleted ? 'Review' : 'Continue'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
