import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Edit3,
  PlusCircle,
  Trash2,
  Users,
  AlertTriangle,
} from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';
import { getCategoryStyle, getDifficultyStyle } from '../../utils/helpers';

export default function CourseManagement() {
  const { courseId } = useParams();
  const { getCourseById, enrolments, deleteLesson } = useLMS();
  const { addToast } = useToast();

  const [lessonToDelete, setLessonToDelete] = useState(null);

  const course = getCourseById(courseId);

  if (!course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Course not found"
        description="The course you're trying to manage doesn't exist."
        action={
          <Link to="/teacher/my-courses">
            <Button>Back to My Courses</Button>
          </Link>
        }
      />
    );
  }

  const lessons = [...(course.lessons || [])].sort((a, b) => a.order - b.order);
  const enrolledCount = enrolments.filter((e) => e.courseId === course.id).length;
  const catStyle = getCategoryStyle(course.category);
  const diffStyle = getDifficultyStyle(course.difficulty);

  const confirmDeleteLesson = async () => {
    if (!lessonToDelete) return;
    try {
      await deleteLesson(course.id, lessonToDelete.id);
      addToast(`Deleted lesson "${lessonToDelete.title}"`);
      setLessonToDelete(null);
    } catch (deleteError) {
      addToast(deleteError.message, 'error');
    }
  };

  return (
    <div className="space-y-8">
      <Link
        to="/teacher/my-courses"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#6C4CF1]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Courses</span>
      </Link>

      {/* Course Overview Card */}
      <div className="rounded-3xl bg-white border border-[#E5EAF2] shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 min-h-[220px]">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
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
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">
              {course.title}
            </h1>
            <p className="text-sm text-[#64748B] leading-relaxed">{course.description}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5EAF2]">
            <div className="flex items-center gap-6 text-sm font-semibold text-[#18243A]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#6C4CF1]" />
                {lessons.length} {lessons.length === 1 ? 'Lesson' : 'Lessons'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#0FAF9A]" />
                {enrolledCount} Enrolled Students
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link to={`/teacher/courses/${course.id}/edit`}>
                <Button variant="outline" size="sm">
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Course</span>
                </Button>
              </Link>
              <Link to={`/teacher/students?course=${course.id}`}>
                <Button variant="secondary" size="sm">
                  <Users className="w-4 h-4" />
                  <span>View Students</span>
                </Button>
              </Link>
              <Link to={`/teacher/courses/${course.id}/lessons/create`}>
                <Button variant="teal" size="sm">
                  <PlusCircle className="w-4 h-4" />
                  <span>Add Lesson</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lesson List */}
      <section className="rounded-3xl bg-white border border-[#E5EAF2] p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#18243A]">Course Lessons</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Organize, edit, or remove lessons in this course curriculum.
            </p>
          </div>
          <Link to={`/teacher/courses/${course.id}/lessons/create`}>
            <Button size="sm">
              <PlusCircle className="w-4 h-4" />
              <span>Add Lesson</span>
            </Button>
          </Link>
        </div>

        {lessons.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            tone="teal"
            title="No lessons yet"
            description="Add your first lesson so enrolled students can begin learning."
            action={
              <Link to={`/teacher/courses/${course.id}/lessons/create`}>
                <Button variant="teal">Add First Lesson</Button>
              </Link>
            }
          />
        ) : (
          <div className="divide-y divide-[#E5EAF2] border border-[#E5EAF2] rounded-2xl overflow-hidden">
            {lessons.map((lesson, idx) => (
              <div
                key={lesson.id}
                className="p-4 sm:p-5 bg-white hover:bg-[#F7F8FC]/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F0EBFF] text-[#6C4CF1] flex items-center justify-center font-extrabold text-sm shrink-0">
                    {lesson.order || idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#18243A]">
                      {lesson.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-1 leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-14 md:pl-0 shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] mr-2">
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.duration}
                  </span>
                  <Link to={`/teacher/courses/${course.id}/lessons/${lesson.id}/edit`}>
                    <Button variant="outline" size="sm">
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setLessonToDelete(lesson)}
                    className="text-[#E55342] hover:bg-[#FFF0ED] hover:text-[#E55342]"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Delete Lesson Confirmation Modal */}
      <Modal
        isOpen={Boolean(lessonToDelete)}
        onClose={() => setLessonToDelete(null)}
        title="Delete Lesson"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF0ED] border border-[#FFD4CE]">
            <AlertTriangle className="w-5 h-5 text-[#E55342] shrink-0 mt-0.5" />
            <p className="text-sm text-[#18243A] leading-relaxed">
              Are you sure you want to delete{' '}
              <span className="font-bold">&ldquo;{lessonToDelete?.title}&rdquo;</span>? This
              will remove it from the curriculum and student progress records.
            </p>
          </div>
          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setLessonToDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDeleteLesson}>
              Delete Lesson
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
