import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass } from 'lucide-react';
import CourseFilters from '../../components/courses/CourseFilters';
import CourseCard from '../../components/courses/CourseCard';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';
import { calculateCourseProgress } from '../../utils/helpers';

export default function ExploreCourses() {
  const [searchParams] = useSearchParams();
  const { currentUser } = useAuth();
  const { courses, getEnrolment, getCourseEnrolmentCount, enrollInCourse } = useLMS();
  const { addToast } = useToast();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearch(q);
  }, [searchParams]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();

    let list = courses.filter((course) => {
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.teacherName.toLowerCase().includes(q) ||
        (course.tags || []).some((t) => t.toLowerCase().includes(q));

      const matchesCategory = category === 'All' || course.category === category;
      const matchesDifficulty = difficulty === 'All' || course.difficulty === difficulty;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'popular') {
        return getCourseEnrolmentCount(b) - getCourseEnrolmentCount(a);
      }
      if (sortBy === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'lessons') {
        return (b.lessons?.length || 0) - (a.lessons?.length || 0);
      }
      return a.title.localeCompare(b.title);
    });

    return list;
  }, [courses, search, category, difficulty, sortBy, getCourseEnrolmentCount]);

  const handleEnroll = async (course) => {
    try {
      await enrollInCourse(course.id);
      addToast(`Enrolled in "${course.title}"!`);
    } catch (enrollError) {
      addToast(enrollError.message, 'error');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setDifficulty('All');
    setSortBy('popular');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">
            Explore Courses
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Discover expert-led courses across programming, web development, databases, and AI.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E5EAF2] text-xs font-bold text-[#18243A]">
          <Compass className="w-4 h-4 text-[#6C4CF1]" />
          <span>{filteredCourses.length} courses available</span>
        </div>
      </div>

      <CourseFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {filteredCourses.length === 0 ? (
        <EmptyState
          icon={Compass}
          title="No courses match your filters"
          description="Try clearing your search query or selecting a different category or difficulty level."
          action={
            <Button variant="secondary" onClick={resetFilters}>
              Reset All Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const enrolment = getEnrolment(course.id, currentUser?.id);
            const progress = enrolment
              ? calculateCourseProgress(course, enrolment.completedLessonIds)
              : null;

            return (
              <CourseCard
                key={course.id}
                course={course}
                enrolmentCount={getCourseEnrolmentCount(course)}
                isEnrolled={Boolean(enrolment)}
                progress={progress}
                onEnroll={handleEnroll}
                mode="explore"
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
