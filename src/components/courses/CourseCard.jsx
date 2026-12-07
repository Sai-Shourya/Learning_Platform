import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import Avatar from '../common/Avatar';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import { getCategoryStyle, getDifficultyStyle } from '../../utils/helpers';

export default function CourseCard({
  course,
  enrolmentCount,
  isEnrolled = false,
  progress = null,
  onEnroll,
  mode = 'explore', // 'explore' | 'enrolled'
}) {
  const catStyle = getCategoryStyle(course.category);
  const diffStyle = getDifficultyStyle(course.difficulty);
  const lessonsCount = course.lessons?.length || 0;
  const firstLessonId = course.lessons?.[0]?.id;

  const continueUrl = firstLessonId
    ? `/student/courses/${course.id}/lessons/${firstLessonId}`
    : `/student/courses/${course.id}`;

  return (
    <div className="group rounded-2xl bg-white border border-[#E5EAF2] shadow-soft card-hover overflow-hidden flex flex-col">
      <Link to={`/student/courses/${course.id}`} className="relative block overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-44 object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-sm ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
          >
            {course.category}
          </span>
        </div>
        {progress?.isCompleted && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0FAF9A] text-white text-[11px] font-bold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Completed</span>
          </div>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${diffStyle.bg} ${diffStyle.text}`}>
            {course.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
            <BookOpen className="w-3.5 h-3.5 text-[#6C4CF1]" />
            {lessonsCount} {lessonsCount === 1 ? 'lesson' : 'lessons'}
          </span>
        </div>

        <Link
          to={`/student/courses/${course.id}`}
          className="text-base font-bold text-[#18243A] group-hover:text-[#6C4CF1] transition-colors line-clamp-2"
        >
          {course.title}
        </Link>

        {mode === 'explore' && (
          <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        )}

        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#E5EAF2]/70">
          <Avatar
            name={course.teacherName}
            color={course.teacherAvatarColor || '#0FAF9A'}
            size="xs"
          />
          <span className="text-xs font-semibold text-[#18243A] truncate">
            {course.teacherName}
          </span>
          {mode === 'explore' && typeof enrolmentCount === 'number' && (
            <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#64748B] shrink-0">
              <Users className="w-3.5 h-3.5" />
              {enrolmentCount.toLocaleString()}
            </span>
          )}
        </div>

        {mode === 'enrolled' && progress && (
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#64748B]">
                {progress.completed} of {progress.total} lessons
              </span>
              <span className={progress.isCompleted ? 'text-[#0FAF9A]' : 'text-[#6C4CF1]'}>
                {progress.percentage}%
              </span>
            </div>
            <ProgressBar
              value={progress.percentage}
              color={progress.isCompleted ? 'teal' : 'purple'}
            />
          </div>
        )}

        <div className="mt-auto pt-4">
          {mode === 'enrolled' || isEnrolled ? (
            <Link to={continueUrl} className="block">
              <Button
                variant={progress?.isCompleted ? 'teal' : 'primary'}
                className="w-full"
                size="sm"
              >
                <span>{progress?.isCompleted ? 'Review Course' : 'Continue Learning'}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          ) : (
            <Button
              variant="secondary"
              className="w-full"
              size="sm"
              onClick={() => onEnroll?.(course)}
            >
              Enroll Now
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
