import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  PlayCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import ProgressBar from '../../components/common/ProgressBar';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';
import {
  calculateCourseProgress,
  getCategoryStyle,
  getDifficultyStyle,
} from '../../utils/helpers';

export default function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    getCourseById,
    getEnrolment,
    getCourseEnrolmentCount,
    enrollInCourse,
    loading,
    error,
    reload,
  } = useLMS();
  const { addToast } = useToast();

  const course = getCourseById(courseId);

  if (loading && !course) {
    return <p className="py-12 text-center text-sm font-medium text-[#64748B]">Loading course...</p>;
  }

  if (error && !course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Unable to load course"
        description={error}
        action={<Button onClick={reload}>Try Again</Button>}
      />
    );
  }

  if (!course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Course not found"
        description="The course you're looking for doesn't exist or may have been removed."
        action={
          <Link to="/student/explore">
            <Button>Back to Explore Courses</Button>
          </Link>
        }
      />
    );
  }

  const enrolment = getEnrolment(course.id, currentUser?.id);
  const isEnrolled = Boolean(enrolment);
  const progress = isEnrolled
    ? calculateCourseProgress(course, enrolment.completedLessonIds)
    : null;

  const lessons = [...(course.lessons || [])].sort((a, b) => a.order - b.order);
  const firstLesson = lessons[0];
  const nextIncompleteLesson =
    lessons.find((l) => !enrolment?.completedLessonIds.includes(l.id)) || firstLesson;

  const catStyle = getCategoryStyle(course.category);
  const diffStyle = getDifficultyStyle(course.difficulty);
  const totalEnrolments = getCourseEnrolmentCount(course);

  const handleEnroll = async () => {
    try {
      await enrollInCourse(course.id);
      addToast(`Successfully enrolled in "${course.title}"!`);
    } catch (enrollError) {
      addToast(enrollError.message, 'error');
    }
  };

  const handleContinue = () => {
    if (nextIncompleteLesson) {
      navigate(`/student/courses/${course.id}/lessons/${nextIncompleteLesson.id}`);
    } else {
      addToast('This course does not have lessons yet.', 'info');
    }
  };

  return (
    <div className="space-y-8">
      <Link
        to="/student/explore"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#6C4CF1] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Explore Courses</span>
      </Link>

      {/* Course Hero Banner */}
      <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 relative min-h-[240px]">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
              >
                {course.category}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${diffStyle.bg} ${diffStyle.text}`}
              >
                {course.difficulty}
              </span>
              {isEnrolled && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E5F8F4] text-[#0FAF9A] text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Enrolled
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A] leading-tight">
              {course.title}
            </h1>

            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              {course.description}
            </p>

            {course.tags && course.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-[#F7F8FC] border border-[#E5EAF2] text-xs font-medium text-[#64748B]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5 pt-4 border-t border-[#E5EAF2]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Avatar
                  name={course.teacherName}
                  color={course.teacherAvatarColor || '#0FAF9A'}
                  size="md"
                />
                <div>
                  <p className="text-xs text-[#64748B]">Instructor</p>
                  <p className="text-sm font-bold text-[#18243A]">{course.teacherName}</p>
                </div>
              </div>

              <div className="flex items-center gap-5 text-sm font-semibold text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#6C4CF1]" />
                  {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#29B6D1]" />
                  {totalEnrolments.toLocaleString()} students
                </span>
              </div>
            </div>

            {isEnrolled && progress && (
              <div className="rounded-2xl bg-[#F7F8FC] border border-[#E5EAF2] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#18243A]">
                    Your Progress: {progress.completed} of {progress.total} lessons completed
                  </span>
                  <span className="text-[#0FAF9A]">{progress.percentage}%</span>
                </div>
                <ProgressBar value={progress.percentage} color="teal" />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {isEnrolled ? (
                <Button size="lg" variant="teal" onClick={handleContinue}>
                  <PlayCircle className="w-5 h-5" />
                  <span>
                    {progress?.isCompleted ? 'Review Course Lessons' : 'Continue Learning'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button size="lg" onClick={handleEnroll}>
                  <Sparkles className="w-5 h-5" />
                  <span>Enroll Now</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum List */}
      <section className="rounded-3xl bg-white border border-[#E5EAF2] shadow-soft p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-[#18243A]">Course Curriculum</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {lessons.length} structured lessons designed for step-by-step mastery
            </p>
          </div>
          {!isEnrolled && lessons.length > 0 && (
            <span className="text-xs font-semibold text-[#6C4CF1]">
              Enroll to unlock full interactive lesson tracking
            </span>
          )}
        </div>

        {lessons.length === 0 ? (
          <p className="text-sm text-[#64748B] py-4">
            Lessons are currently being prepared by the instructor.
          </p>
        ) : (
          <div className="divide-y divide-[#E5EAF2] border border-[#E5EAF2] rounded-2xl overflow-hidden">
            {lessons.map((lesson, idx) => {
              const isCompleted = enrolment?.completedLessonIds.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  className="p-4 sm:p-5 bg-white hover:bg-[#F7F8FC]/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 ${
                        isCompleted
                          ? 'bg-[#E5F8F4] text-[#0FAF9A]'
                          : 'bg-[#F0EBFF] text-[#6C4CF1]'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm sm:text-base font-bold text-[#18243A]">
                          {lesson.title}
                        </h3>
                        {isCompleted && (
                          <span className="px-2 py-0.5 rounded-full bg-[#E5F8F4] text-[#0FAF9A] text-[11px] font-bold">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-1 leading-relaxed">
                        {lesson.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:shrink-0 pl-14 sm:pl-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <Clock className="w-3.5 h-3.5" />
                      {lesson.duration}
                    </span>

                    {isEnrolled && (
                      <Link to={`/student/courses/${course.id}/lessons/${lesson.id}`}>
                        <Button size="sm" variant={isCompleted ? 'outline' : 'secondary'}>
                          {isCompleted ? 'Review' : 'Start'}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
