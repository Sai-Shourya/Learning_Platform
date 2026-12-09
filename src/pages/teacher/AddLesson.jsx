import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import LessonForm from '../../components/lessons/LessonForm';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';

export default function AddLesson() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { getCourseById, addLesson } = useLMS();
  const { addToast } = useToast();

  const course = getCourseById(courseId);

  if (!course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Course not found"
        description="Cannot add a lesson because the course was not found."
        action={
          <Link to="/teacher/my-courses">
            <Button>Back to My Courses</Button>
          </Link>
        }
      />
    );
  }

  const nextOrder = (course.lessons?.length || 0) + 1;

  const handleCreateLesson = async (lessonInput) => {
    try {
      const created = await addLesson(course.id, lessonInput);
      addToast(`Added lesson "${created.title}" to ${course.title}!`);
      navigate(`/teacher/courses/${course.id}`);
    } catch (createError) {
      addToast(createError.message, 'error');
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
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">Add New Lesson</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Create formatted lesson content for <span className="font-semibold text-[#18243A]">{course.title}</span>.
        </p>
      </div>

      <LessonForm
        defaultOrder={nextOrder}
        submitLabel="Save Lesson"
        onSubmit={handleCreateLesson}
        onCancel={() => navigate(`/teacher/courses/${course.id}`)}
      />
    </div>
  );
}
