import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ListChecks,
  Pause,
  Play,
  Volume2,
  Maximize2,
} from 'lucide-react';
import Logo from '../../components/common/Logo';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import LessonContent from '../../components/lessons/LessonContent';
import LessonSidebar from '../../components/lessons/LessonSidebar';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';
import { calculateCourseProgress } from '../../utils/helpers';

export default function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { getCourseById, getEnrolment, markLessonCompleted, enrollInCourse } = useLMS();
  const { addToast } = useToast();

  const [mobileCurriculumOpen, setMobileCurriculumOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulatedProgress, setSimulatedProgress] = useState(28);

  const course = getCourseById(courseId);

  useEffect(() => {
    setIsPlaying(false);
    setSimulatedProgress(28);
  }, [lessonId]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSimulatedProgress((p) => (p >= 100 ? 100 : p + 2));
    }, 800);
    return () => clearInterval(timer);
  }, [isPlaying]);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F7F8FC] flex items-center justify-center p-6">
        <EmptyState
          icon={BookOpen}
          title="Course not found"
          description="We couldn't locate this course."
          action={
            <Link to="/student/my-courses">
              <Button>Back to My Courses</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const lessons = [...(course.lessons || [])].sort((a, b) => a.order - b.order);
  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const lesson = currentIndex >= 0 ? lessons[currentIndex] : lessons[0];

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#F7F8FC] flex items-center justify-center p-6">
        <EmptyState
          icon={BookOpen}
          title="No lessons available yet"
          description="The instructor has not published lessons for this course yet."
          action={
            <Link to={`/student/courses/${course.id}`}>
              <Button>Back to Course Details</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const enrolment = getEnrolment(course.id, currentUser?.id);
  const completedLessonIds = enrolment?.completedLessonIds || [];
  const isCompleted = completedLessonIds.includes(lesson.id);
  const progress = calculateCourseProgress(course, completedLessonIds);

  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const handleMarkCompleted = async () => {
    try {
      if (!enrolment) {
        await enrollInCourse(course.id);
      }
      await markLessonCompleted(course.id, lesson.id);
      addToast(`Completed "${lesson.title}"!`);
    } catch (completionError) {
      addToast(completionError.message, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex flex-col">
      {/* Focused Learning Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E5EAF2] px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to={`/student/courses/${course.id}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5EAF2] text-xs font-bold text-[#18243A] hover:bg-[#F7F8FC] transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Course</span>
          </Link>

          <div className="hidden md:block">
            <Logo size="sm" showText={false} />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C4CF1] truncate">
              {course.title}
            </p>
            <h1 className="text-sm font-extrabold text-[#18243A] truncate">{lesson.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E5F8F4] text-[#0FAF9A] text-xs font-bold">
            <span>{progress.percentage}% Complete</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileCurriculumOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F0EBFF] text-[#6C4CF1] text-xs font-bold"
          >
            <ListChecks className="w-4 h-4" />
            <span>Curriculum</span>
          </button>
        </div>
      </header>

      {/* Main Learning Workspace + Right Curriculum Sidebar */}
      <div className="flex-1 flex min-h-0">
        <main className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Video Player Placeholder */}
            <div className="rounded-3xl overflow-hidden bg-[#18243A] shadow-card border border-[#24334F] relative">
              <div className="aspect-video relative flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#18243A] via-[#242F4D] to-[#312465]">
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-bold">
                    Lesson {currentIndex + 1} of {lessons.length}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.duration}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-[#6C4CF1] to-[#8B5CF6] text-white flex items-center justify-center shadow-glow hover:scale-105 transition-transform"
                  aria-label={isPlaying ? 'Pause lesson video' : 'Play lesson video'}
                >
                  {isPlaying ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1 fill-current" />
                  )}
                </button>

                <p className="text-white font-bold text-base sm:text-lg mt-4 max-w-lg">
                  {lesson.title}
                </p>
                <p className="text-xs text-white/70 mt-1">
                  {isPlaying
                    ? 'Playing interactive lesson preview...'
                    : 'Click play to preview lesson presentation'}
                </p>
              </div>

              {/* Player Controls Bar */}
              <div className="px-5 py-3 bg-[#111A2B] text-white flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="text-white/90 hover:text-white"
                  aria-label="Toggle playback"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <div
                  className="flex-1 h-2 rounded-full bg-white/15 overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                    setSimulatedProgress(Math.max(0, Math.min(100, pct)));
                  }}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#6C4CF1] to-[#0FAF9A] rounded-full transition-all"
                    style={{ width: `${simulatedProgress}%` }}
                  />
                </div>

                <span className="text-[11px] font-mono text-white/75">{simulatedProgress}%</span>
                <Volume2 className="w-4 h-4 text-white/75 hidden sm:block" />
                <Maximize2 className="w-4 h-4 text-white/75 hidden sm:block" />
              </div>
            </div>

            {/* Lesson Title, Description & Completion Action */}
            <div className="rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-soft space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[#E5EAF2]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6C4CF1]">
                    Lesson {currentIndex + 1} · {course.title}
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#18243A] mt-1">{lesson.title}</h2>
                  <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                    {lesson.description}
                  </p>
                </div>

                <div className="shrink-0">
                  {isCompleted ? (
                    <Button variant="teal" size="md" className="cursor-default">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Completed</span>
                    </Button>
                  ) : (
                    <Button variant="primary" size="md" onClick={handleMarkCompleted}>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Mark as Completed</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Lesson Reading Content */}
              <LessonContent content={lesson.content} />

              {/* Bottom Navigation Controls */}
              <div className="pt-6 border-t border-[#E5EAF2] flex flex-wrap items-center justify-between gap-3">
                <Button
                  variant="outline"
                  disabled={!prevLesson}
                  onClick={() =>
                    prevLesson &&
                    navigate(`/student/courses/${course.id}/lessons/${prevLesson.id}`)
                  }
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Lesson</span>
                </Button>

                <div className="flex items-center gap-3">
                  {!isCompleted && (
                    <Button variant="secondary" onClick={handleMarkCompleted}>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Mark as Completed</span>
                    </Button>
                  )}

                  <Button
                    variant={nextLesson ? 'primary' : 'teal'}
                    disabled={!nextLesson}
                    onClick={() =>
                      nextLesson &&
                      navigate(`/student/courses/${course.id}/lessons/${nextLesson.id}`)
                    }
                  >
                    <span>Next Lesson</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Desktop Right Sidebar */}
        <aside className="hidden lg:block w-80 xl:w-96 shrink-0">
          <div className="sticky top-16 h-[calc(100vh-4rem)]">
            <LessonSidebar
              course={course}
              currentLessonId={lesson.id}
              completedLessonIds={completedLessonIds}
              progress={progress}
            />
          </div>
        </aside>
      </div>

      {/* Mobile / Tablet Curriculum Drawer */}
      {mobileCurriculumOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#18243A]/45"
            onClick={() => setMobileCurriculumOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-full h-full">
            <LessonSidebar
              course={course}
              currentLessonId={lesson.id}
              completedLessonIds={completedLessonIds}
              progress={progress}
              onClose={() => setMobileCurriculumOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
