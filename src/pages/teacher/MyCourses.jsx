import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Edit3,
  PlusCircle,
  Search,
  Users,
} from 'lucide-react';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { formatDate, getCategoryStyle, getDifficultyStyle } from '../../utils/helpers';

export default function TeacherMyCourses() {
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const { courses, enrolments } = useLMS();
  const [search, setSearch] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearch(q);
  }, [searchParams]);

  const teacherCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      if (c.teacherId !== currentUser?.id) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [courses, currentUser?.id, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">My Courses</h1>
          <p className="text-sm text-[#64748B] mt-1">
            All courses authored under your instructor studio.
          </p>
        </div>

        <Link to="/teacher/courses/create">
          <Button>
            <PlusCircle className="w-4 h-4" />
            <span>Create New Course</span>
          </Button>
        </Link>
      </div>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter your courses..."
          className="w-full rounded-xl border border-[#E5EAF2] bg-white pl-10 pr-4 py-2.5 text-sm text-[#18243A] placeholder:text-[#94A3B8] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
        />
      </div>

      {teacherCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No courses found"
          description={
            search
              ? 'Try adjusting your search query.'
              : 'You have not created any courses yet. Launch your first course now!'
          }
          action={
            <Link to="/teacher/courses/create">
              <Button>Create Course</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teacherCourses.map((course) => {
            const cat = getCategoryStyle(course.category);
            const diff = getDifficultyStyle(course.difficulty);
            const enrolledCount = enrolments.filter((e) => e.courseId === course.id).length;

            return (
              <div
                key={course.id}
                className="rounded-2xl bg-white border border-[#E5EAF2] shadow-soft card-hover overflow-hidden flex flex-col"
              >
                <div className="relative">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-44 object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold border ${cat.bg} ${cat.text} ${cat.border}`}
                  >
                    {course.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold ${diff.bg} ${diff.text}`}>
                      {course.difficulty}
                    </span>
                    <span className="text-[#64748B] inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(course.createdAt)}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#18243A] line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-2 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B] mt-4 pt-3 border-t border-[#E5EAF2]/80">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#6C4CF1]" />
                      {course.lessons.length} lessons
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#0FAF9A]" />
                      {enrolledCount} students
                    </span>
                  </div>

                  <div className="mt-4 pt-2 grid grid-cols-2 gap-2">
                    <Link to={`/teacher/courses/${course.id}/edit`}>
                      <Button variant="outline" size="sm" className="w-full">
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </Button>
                    </Link>
                    <Link to={`/teacher/courses/${course.id}`}>
                      <Button variant="secondary" size="sm" className="w-full">
                        Manage
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
