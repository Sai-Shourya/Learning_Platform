import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Users, ChevronRight } from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import ProgressBar from '../../components/common/ProgressBar';
import EmptyState from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { calculateCourseProgress, formatDate } from '../../utils/helpers';

export default function EnrolledStudents() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { courses, enrolments } = useLMS();

  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState(searchParams.get('course') || 'All');

  useEffect(() => {
    const c = searchParams.get('course');
    if (c) setCourseFilter(c);
  }, [searchParams]);

  const teacherCourses = useMemo(
    () => courses.filter((c) => c.teacherId === currentUser?.id),
    [courses, currentUser?.id]
  );

  const rows = useMemo(() => {
    const teacherCourseMap = new Map(teacherCourses.map((c) => [c.id, c]));
    const q = search.trim().toLowerCase();

    return enrolments
      .filter((enr) => teacherCourseMap.has(enr.courseId))
      .map((enr) => {
        const course = teacherCourseMap.get(enr.courseId);
        const progress = calculateCourseProgress(course, enr.completedLessonIds);
        return {
          enrolment: enr,
          course,
          progress,
        };
      })
      .filter((item) => {
        const matchesCourse = courseFilter === 'All' || item.course.id === courseFilter;
        const matchesSearch =
          !q ||
          item.enrolment.studentName.toLowerCase().includes(q) ||
          item.enrolment.studentEmail.toLowerCase().includes(q) ||
          item.course.title.toLowerCase().includes(q);
        return matchesCourse && matchesSearch;
      });
  }, [teacherCourses, enrolments, search, courseFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">
          Enrolled Students
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Monitor student enrolments and lesson completion across your courses. Click any student
          to inspect detailed progress.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-white border border-[#E5EAF2] p-4 shadow-soft grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-7 relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students by name, email, or course..."
            className="w-full rounded-xl border border-[#E5EAF2] bg-[#F7F8FC] pl-10 pr-4 py-2.5 text-sm text-[#18243A] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          />
        </div>

        <div className="md:col-span-5">
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            aria-label="Filter by course"
            className="w-full rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-medium text-[#18243A] focus:border-[#6C4CF1] focus:outline-none focus:ring-2 focus:ring-[#6C4CF1]/15"
          >
            <option value="All">All My Courses</option>
            {teacherCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching student enrolments"
          description="Try clearing your search or selecting another course filter."
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5EAF2] bg-[#F7F8FC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 px-5">Student Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Enrolled Course</th>
                  <th className="py-3.5 px-4 text-center">Lessons Completed</th>
                  <th className="py-3.5 px-4 text-center">Total Lessons</th>
                  <th className="py-3.5 px-4 min-w-[160px]">Progress</th>
                  <th className="py-3.5 px-5">Enrolment Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF2] text-sm">
                {rows.map(({ enrolment, course, progress }) => (
                  <tr
                    key={enrolment.id}
                    onClick={() => navigate(`/teacher/students/${enrolment.studentId}`)}
                    className="cursor-pointer hover:bg-[#F0EBFF]/35 transition-colors group"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <Avatar name={enrolment.studentName} color="#6C4CF1" size="sm" />
                        <span className="font-bold text-[#18243A] group-hover:text-[#6C4CF1] transition-colors">
                          {enrolment.studentName}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs text-[#64748B]">
                      {enrolment.studentEmail}
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#18243A]">{course.title}</td>
                    <td className="py-4 px-4 text-center font-bold text-[#0FAF9A]">
                      {progress.completed}
                    </td>
                    <td className="py-4 px-4 text-center font-semibold text-[#64748B]">
                      {progress.total}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5">
                        <ProgressBar
                          value={progress.percentage}
                          color={progress.isCompleted ? 'teal' : 'purple'}
                          height="h-2"
                        />
                        <span className="text-xs font-extrabold text-[#18243A] w-9 text-right">
                          {progress.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                        <span>{formatDate(enrolment.enrolledAt)}</span>
                        <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#6C4CF1]" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
