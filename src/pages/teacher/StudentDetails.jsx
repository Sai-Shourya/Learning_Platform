import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Mail,
  Users,
} from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import ProgressBar from '../../components/common/ProgressBar';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useLMS } from '../../context/LMSContext';
import { calculateCourseProgress, formatDate } from '../../utils/helpers';

export default function StudentDetails() {
  const { studentId } = useParams();
  const { currentUser } = useAuth();
  const { courses, enrolments } = useLMS();

  const studentEnrolments = useMemo(() => {
    const teacherCourseIds = new Set(
      courses.filter((c) => c.teacherId === currentUser?.id).map((c) => c.id)
    );
    return enrolments
      .filter((e) => e.studentId === studentId && teacherCourseIds.has(e.courseId))
      .map((enr) => {
        const course = courses.find((c) => c.id === enr.courseId);
        if (!course) return null;
        return {
          enrolment: enr,
          course,
          progress: calculateCourseProgress(course, enr.completedLessonIds),
        };
      })
      .filter(Boolean);
  }, [courses, currentUser?.id, enrolments, studentId]);

  if (studentEnrolments.length === 0) {
    return (
      <EmptyState
        icon={Users}
        title="Student record not found"
        description="This student is not currently enrolled in any of your courses."
        action={
          <Link to="/teacher/students">
            <Button>Back to Enrolled Students</Button>
          </Link>
        }
      />
    );
  }

  const studentInfo = studentEnrolments[0].enrolment;
  const totalLessonsCompleted = studentEnrolments.reduce(
    (sum, item) => sum + item.progress.completed,
    0
  );
  const completedCourses = studentEnrolments.filter((i) => i.progress.isCompleted).length;

  return (
    <div className="space-y-6">
      <Link
        to="/teacher/students"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#6C4CF1]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Enrolled Students</span>
      </Link>

      {/* Student Header Card */}
      <div className="rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Avatar name={studentInfo.studentName} color="#6C4CF1" size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold text-[#18243A]">
                {studentInfo.studentName}
              </h1>
              <Badge tone="purple">Student</Badge>
            </div>
            <p className="text-sm text-[#64748B] inline-flex items-center gap-1.5 mt-1">
              <Mail className="w-4 h-4" />
              {studentInfo.studentEmail}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#F0EBFF]/70 px-4 py-3 text-center">
            <p className="text-xl font-extrabold text-[#6C4CF1]">{studentEnrolments.length}</p>
            <p className="text-[11px] font-semibold text-[#64748B]">Courses</p>
          </div>
          <div className="rounded-2xl bg-[#E5F8F4] px-4 py-3 text-center">
            <p className="text-xl font-extrabold text-[#0FAF9A]">{totalLessonsCompleted}</p>
            <p className="text-[11px] font-semibold text-[#64748B]">Lessons Done</p>
          </div>
          <div className="rounded-2xl bg-[#FFF6E5] px-4 py-3 text-center">
            <p className="text-xl font-extrabold text-[#D9820B]">{completedCourses}</p>
            <p className="text-[11px] font-semibold text-[#64748B]">Completed</p>
          </div>
        </div>
      </div>

      {/* Per-Course Detailed Progress */}
      <div className="space-y-5">
        {studentEnrolments.map(({ enrolment, course, progress }) => {
          const lessons = [...(course.lessons || [])].sort((a, b) => a.order - b.order);
          const doneSet = new Set(enrolment.completedLessonIds);

          return (
            <div
              key={enrolment.id}
              className="rounded-3xl bg-white border border-[#E5EAF2] p-6 shadow-soft space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-20 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <Link
                      to={`/teacher/courses/${course.id}`}
                      className="text-lg font-bold text-[#18243A] hover:text-[#6C4CF1]"
                    >
                      {course.title}
                    </Link>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mt-1">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Enrolled {formatDate(enrolment.enrolledAt)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {progress.completed}/{progress.total} lessons
                      </span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-56 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-[#64748B]">Completion</span>
                    <span className={progress.isCompleted ? 'text-[#0FAF9A]' : 'text-[#6C4CF1]'}>
                      {progress.percentage}%
                    </span>
                  </div>
                  <ProgressBar
                    value={progress.percentage}
                    color={progress.isCompleted ? 'teal' : 'purple'}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2 border-t border-[#E5EAF2]">
                {lessons.map((lesson, idx) => {
                  const done = doneSet.has(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      className={`flex items-center gap-3 p-3 rounded-xl border ${
                        done
                          ? 'bg-[#E5F8F4]/50 border-[#BEECE3]'
                          : 'bg-[#F7F8FC] border-[#E5EAF2]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-[#0FAF9A] shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                      )}
                      <span className="text-xs font-semibold text-[#18243A] truncate">
                        {idx + 1}. {lesson.title}
                      </span>
                      {done && (
                        <Award className="w-3.5 h-3.5 text-[#0FAF9A] ml-auto shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
