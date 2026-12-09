import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CourseForm from '../../components/courses/CourseForm';
import { useLMS } from '../../context/LMSContext';
import { useToast } from '../../context/ToastContext';

export default function CreateCourse() {
  const { createCourse } = useLMS();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleCreate = async (courseInput) => {
    try {
      const created = await createCourse(courseInput);
      addToast(`Created course "${created.title}"!`);
      navigate(`/teacher/courses/${created.id}`);
    } catch (createError) {
      addToast(createError.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/teacher/my-courses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#6C4CF1] mb-3"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Courses</span>
        </Link>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#18243A]">
          Create a New Course
        </h1>
        <p className="text-sm text-[#64748B] mt-1">
          Set up your course details, choose a vibrant cover thumbnail, and publish it to LearnSpace.
        </p>
      </div>

      <CourseForm
        submitLabel="Create Course"
        onSubmit={handleCreate}
        onCancel={() => navigate('/teacher/my-courses')}
      />
    </div>
  );
}
