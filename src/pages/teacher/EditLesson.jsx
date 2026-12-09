import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import LessonForm from '../../components/lessons/LessonForm';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';

export default function EditLesson() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { getCourseById, updateLesson } = useLMS();
  const { addToast } = useToast();

  const course = getCourseById(courseId);
  const lesson = course?.lessons?.find((l) => l.id === lessonId);

  if (!course || !lesson) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Lesson not found"
        description="The lesson you are trying to edit could not be found."
        action={
          <Link to={course ? `/teacher/courses/${course.id}` : '/teacher/my-courses'}>
            <Button>Back</Button>
          </Link>
        }
      />
    );
  }

  const handleUpdateLesson = async (updates) => {
    try {
      await updateLesson(course.id, lesson.id, updates);
      addToast(`Saved updates to "${updates.title}"!`);
      navigate(`/teacher/courses/${course.id}`);
    } catch (updateError) {
      addToast(updateError.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to={`/teacher/courses/${course.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#6C4CF1] mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {course.title}</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">Edit Lesson</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Refine lesson content, order, or video reference for &ldquo;{lesson.title}&rdquo;.
        </p>
      </div>

      <LessonForm
        initialData={lesson}
        submitLabel="Save Lesson"
        onSubmit={handleUpdateLesson}
        onCancel={() => navigate(`/teacher/courses/${course.id}`)}
      />
    </div>
  );
}
