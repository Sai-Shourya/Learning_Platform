import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { COURSE_CATEGORIES, DIFFICULTY_LEVELS } from '../../data/courseOptions';

export default function CourseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  difficulty,
  onDifficultyChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="rounded-2xl bg-white border border-[#E5EAF2] p-4 shadow-soft space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses by title, topic, or teacher..."
            className="w-full rounded-xl border border-[#E5EAF2] bg-[#F7F8FC] pl-10 pr-4 py-2.5 text-sm text-[#18243A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
            className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          >
            <option value="All">All Categories</option>
            {COURSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            aria-label="Filter by difficulty"
            className="w-full rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          >
            <option value="All">All Levels</option>
            {DIFFICULTY_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 relative">
          <SlidersHorizontal className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort courses"
            className="w-full rounded-xl border border-[#E5EAF2] bg-white pl-9 pr-3 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          >
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="lessons">Most Lessons</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
