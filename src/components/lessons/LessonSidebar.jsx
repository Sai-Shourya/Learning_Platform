import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PlayCircle, Circle, Clock, X } from 'lucide-react';
import ProgressBar from '../common/ProgressBar';

export default function LessonSidebar({
  course,
  currentLessonId,
  completedLessonIds = [],
  progress,
  onClose,
}) {
  const lessons = [...(course?.lessons || [])].sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col h-full bg-white border-l border-[#E5EAF2]">
      <div className="p-5 border-b border-[#E5EAF2]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6C4CF1]">
              Course Curriculum
            </p>
            <h2 className="text-base font-extrabold text-[#18243A] mt-1 leading-snug">
              {course.title}
            </h2>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-xl text-[#64748B] hover:bg-[#F7F8FC]"
              aria-label="Close curriculum sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#64748B]">
              {progress.completed} of {progress.total} lessons completed
            </span>
            <span className="text-[#0FAF9A]">{progress.percentage}%</span>
          </div>
          <ProgressBar value={progress.percentage} color="teal" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {lessons.map((lesson, idx) => {
          const isCompleted = completedLessonIds.includes(lesson.id);
          const isCurrent = lesson.id === currentLessonId;

          return (
            <Link
              key={lesson.id}
              to={`/student/courses/${course.id}/lessons/${lesson.id}`}
              onClick={onClose}
              className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all ${
                isCurrent
                  ? 'bg-[#F0EBFF] border-[#DDD3FE] shadow-sm'
                  : isCompleted
                  ? 'bg-[#E5F8F4]/45 border-transparent hover:border-[#BEECE3]'
                  : 'bg-white border-transparent hover:bg-[#F7F8FC]'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-[#0FAF9A]" />
                ) : isCurrent ? (
                  <PlayCircle className="w-5 h-5 text-[#6C4CF1]" />
                ) : (
                  <Circle className="w-5 h-5 text-[#CBD5E1]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wide ${
                      isCurrent
                        ? 'text-[#6C4CF1]'
                        : isCompleted
                        ? 'text-[#0FAF9A]'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    Lesson {idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#64748B]">
                    <Clock className="w-3 h-3" />
                    {lesson.duration}
                  </span>
                </div>
                <p
                  className={`text-sm font-semibold mt-0.5 leading-snug ${
                    isCurrent ? 'text-[#18243A]' : 'text-[#334155]'
                  }`}
                >
                  {lesson.title}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
