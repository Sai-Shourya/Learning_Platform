import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Award,
  Clock,
  ArrowRight,
  Compass,
  Sparkles,
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import ActivityList from '../../components/dashboard/ActivityList';
import { CourseProgressBarChart } from '../../components/dashboard/ProgressChart';
import CourseCard from '../../components/courses/CourseCard';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import {
  calculateCourseProgress,
  formatLearningHours,
  parseDurationMinutes,
} from '../../utils/helpers';

export default function StudentDashboard() {
  const { currentUser } = useAuth();
  const { courses, getStudentEnrolments, activities } = useLMS();

  const firstName = currentUser?.name?.split(' ')[0] || 'Alex';

  const enrolledItems = useMemo(() => {
    const enrolments = getStudentEnrolments(currentUser?.id);
    return enrolments
      .map((enr) => {
        const course = courses.find((c) => c.id === enr.courseId);
        if (!course) return null;
        const progress = calculateCourseProgress(course, enr.completedLessonIds);
        return { enrolment: enr, course, progress };
      })
      .filter(Boolean);
  }, [courses, currentUser?.id, getStudentEnrolments]);

  const stats = useMemo(() => {
    const enrolledCount = enrolledItems.length;
    const completedCoursesCount = enrolledItems.filter((i) => i.progress.isCompleted).length;
    const lessonsCompletedCount = enrolledItems.reduce(
      (sum, i) => sum + i.progress.completed,
      0
    );

    const totalMinutes = enrolledItems.reduce((sum, item) => {
      const doneSet = new Set(item.enrolment.completedLessonIds);
      const mins = item.course.lessons
        .filter((l) => doneSet.has(l.id))
        .reduce((m, l) => m + parseDurationMinutes(l.duration), 0);
      return sum + mins;
    }, 0);

    return {
      enrolledCount,
      completedCoursesCount,
      lessonsCompletedCount,
      learningHours: formatLearningHours(totalMinutes),
    };
  }, [enrolledItems]);

  const continueLearningCourses = useMemo(() => {
    const inProgress = enrolledItems.filter((i) => !i.progress.isCompleted);
    return (inProgress.length > 0 ? inProgress : enrolledItems).slice(0, 3);
  }, [enrolledItems]);

  const chartData = useMemo(
    () =>
      enrolledItems.map((item) => ({
        id: item.course.id,
        shortTitle:
          item.course.title.length > 14
            ? `${item.course.title.slice(0, 14)}…`
            : item.course.title,
        percentage: item.progress.percentage,
      })),
    [enrolledItems]
  );

  const studentActivities = useMemo(
    () => activities.filter((a) => a.audience === 'student').slice(0, 5),
    [activities]
  );

  return (
    <div className="space-y-8">
      {/* Greeting Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#6C4CF1] via-[#8B5CF6] to-[#29B6D1] p-6 sm:p-8 text-white shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Daily Learning Streak</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good morning, {firstName}!
          </h1>
          <p className="text-sm sm:text-base text-white/85 mt-1">
            Ready to continue your learning journey?
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <Link to="/student/explore">
            <Button variant="teal">
              <Compass className="w-4 h-4" />
              <span>Explore Courses</span>
            </Button>
          </Link>
          <Link to="/student/progress">
            <Button
              variant="outline"
              className="bg-white/15 text-white border-white/30 hover:bg-white/25"
            >
              View Progress
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Colourful Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={BookOpen}
          label="Enrolled Courses"
          value={stats.enrolledCount}
          subtext="Active learning tracks"
          tone="purple"
        />
        <StatCard
          icon={Award}
          label="Completed Courses"
          value={stats.completedCoursesCount}
          subtext="100% curriculum finished"
          tone="teal"
        />
        <StatCard
          icon={CheckCircle2}
          label="Lessons Completed"
          value={stats.lessonsCompletedCount}
          subtext="Across all enrolled courses"
          tone="sky"
        />
        <StatCard
          icon={Clock}
          label="Learning Hours"
          value={stats.learningHours}
          subtext="Logged lesson time"
          tone="amber"
        />
      </div>

      {/* Continue Learning Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#18243A]">Continue Learning</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Pick up right where you left off in your courses
            </p>
          </div>
          <Link
            to="/student/my-courses"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#6C4CF1] hover:underline"
          >
            <span>All My Courses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {continueLearningCourses.length === 0 ? (
          <EmptyState
            icon={Compass}
            title="You haven’t enrolled in any courses yet"
            description="Explore our catalog of React, Python, PostgreSQL, and Machine Learning courses to start building momentum."
            action={
              <Link to="/student/explore">
                <Button>Explore Courses</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {continueLearningCourses.map(({ course, progress }) => (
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
      </section>

      {/* Learning Overview Chart & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#18243A]">Learning Overview</h2>
              <p className="text-xs text-[#64748B]">Completion percentage across enrolled courses</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#E5F8F4] text-[#0FAF9A] text-xs font-bold">
              Live Sync
            </span>
          </div>
          <CourseProgressBarChart data={chartData} />
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5EAF2] p-6 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-extrabold text-[#18243A]">Recent Activity</h2>
            <span className="text-xs font-semibold text-[#64748B]">Latest updates</span>
          </div>
          <ActivityList items={studentActivities} />
        </div>
      </div>
    </div>
  );
}
