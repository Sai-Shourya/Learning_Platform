import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import CourseForm from '../../components/courses/CourseForm';
import EmptyState from '../../components/common/EmptyState';
import Button from '../../components/common/Button';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';

export default function EditCourse() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { getCourseById, updateCourse } = useLMS();
  const { addToast } = useToast();

  const course = getCourseById(courseId);

  if (!course) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Course not found"
        description="This course could not be found."
        action={
          <Link to="/teacher/my-courses">
            <Button>Back to My Courses</Button>
          </Link>
        }
      />
    );
  }

  const handleUpdate = async (updates) => {
    try {
      await updateCourse(course.id, updates);
      addToast(`Saved changes to "${updates.title}"!`);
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
          <span>Back to Course Management</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">Edit Course</h1>
        <p className="text-sm text-[#64748B] mt-1">
          Update metadata, category, difficulty, or thumbnail for &ldquo;{course.title}&rdquo;.
        </p>
      </div>

      <CourseForm
        initialData={course}
        submitLabel="Save Changes"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/teacher/courses/${course.id}`)}
      />
    </div>
  );
}
