import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_COURSES } from '../data/mockCourses';
import {
  INITIAL_ACTIVITIES,
  INITIAL_ENROLMENTS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockStudents';
import { getStorageItem, setStorageItem } from '../utils/helpers';

const LMSContext = createContext(null);

const COURSES_KEY = 'learnspace_courses_v1';
const ENROLMENTS_KEY = 'learnspace_enrolments_v1';
const ACTIVITIES_KEY = 'learnspace_activities_v1';
const NOTIFICATIONS_KEY = 'learnspace_notifications_v1';

export function LMSProvider({ children }) {
  const [courses, setCourses] = useState(() => getStorageItem(COURSES_KEY, INITIAL_COURSES));
  const [enrolments, setEnrolments] = useState(() =>
    getStorageItem(ENROLMENTS_KEY, INITIAL_ENROLMENTS)
  );
  const [activities, setActivities] = useState(() =>
    getStorageItem(ACTIVITIES_KEY, INITIAL_ACTIVITIES)
  );
  const [notifications, setNotifications] = useState(() =>
    getStorageItem(NOTIFICATIONS_KEY, INITIAL_NOTIFICATIONS)
  );

  useEffect(() => {
    setStorageItem(COURSES_KEY, courses);
  }, [courses]);

  useEffect(() => {
    setStorageItem(ENROLMENTS_KEY, enrolments);
  }, [enrolments]);

  useEffect(() => {
    setStorageItem(ACTIVITIES_KEY, activities);
  }, [activities]);

  useEffect(() => {
    setStorageItem(NOTIFICATIONS_KEY, notifications);
  }, [notifications]);

  const pushActivity = useCallback((activity) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        timestamp: 'Just now',
        ...activity,
      },
      ...prev.slice(0, 19),
    ]);
  }, []);

  const pushNotification = useCallback((notif) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        time: 'Just now',
        read: false,
        ...notif,
      },
      ...prev,
    ]);
  }, []);

  const getCourseById = useCallback(
    (courseId) => courses.find((c) => c.id === courseId) || null,
    [courses]
  );

  const getStudentEnrolments = useCallback(
    (studentId) => enrolments.filter((e) => e.studentId === studentId),
    [enrolments]
  );

  const getEnrolment = useCallback(
    (courseId, studentId) =>
      enrolments.find((e) => e.courseId === courseId && e.studentId === studentId) || null,
    [enrolments]
  );

  const getCourseEnrolmentCount = useCallback(
    (course) => {
      if (!course) return 0;
      const dynamicCount = enrolments.filter((e) => e.courseId === course.id).length;
      return (course.baseEnrolmentCount || 0) + dynamicCount;
    },
    [enrolments]
  );

  const enrollInCourse = useCallback(
    (courseId, student) => {
      if (!student) return null;
      const existing = enrolments.find(
        (e) => e.courseId === courseId && e.studentId === student.id
      );
      if (existing) return existing;

      const course = courses.find((c) => c.id === courseId);
      const newEnrolment = {
        id: `enr-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        studentEmail: student.email,
        courseId,
        enrolledAt: new Date().toISOString().split('T')[0],
        completedLessonIds: [],
      };

      setEnrolments((prev) => [newEnrolment, ...prev]);

      if (course) {
        pushActivity({
          audience: 'student',
          type: 'enrolled',
          title: `Enrolled in "${course.title}"`,
          subtitle: course.teacherName,
        });
        pushActivity({
          audience: 'teacher',
          type: 'enrolled',
          title: `${student.name} enrolled in ${course.title}`,
          subtitle: 'New student enrolment',
        });
        pushNotification({
          role: 'student',
          title: 'Successfully enrolled',
          message: `You are now enrolled in "${course.title}". Start Lesson 1 whenever you're ready!`,
          type: 'success',
        });
        pushNotification({
          role: 'teacher',
          title: 'New student enrolled',
          message: `${student.name} enrolled in ${course.title}.`,
          type: 'accent',
        });
      }

      return newEnrolment;
    },
    [courses, enrolments, pushActivity, pushNotification]
  );

  const markLessonCompleted = useCallback(
    (courseId, lessonId, student) => {
      if (!student) return;
      const course = courses.find((c) => c.id === courseId);
      const lesson = course?.lessons.find((l) => l.id === lessonId);

      setEnrolments((prev) => {
        const exists = prev.some((e) => e.courseId === courseId && e.studentId === student.id);
        if (!exists) {
          return [
            {
              id: `enr-${Date.now()}`,
              studentId: student.id,
              studentName: student.name,
              studentEmail: student.email,
              courseId,
              enrolledAt: new Date().toISOString().split('T')[0],
              completedLessonIds: [lessonId],
            },
            ...prev,
          ];
        }
        return prev.map((e) => {
          if (e.courseId !== courseId || e.studentId !== student.id) return e;
          if (e.completedLessonIds.includes(lessonId)) return e;
          return {
            ...e,
            completedLessonIds: [...e.completedLessonIds, lessonId],
          };
        });
      });

      if (course && lesson) {
        pushActivity({
          audience: 'student',
          type: 'completed',
          title: `Completed "${lesson.title}"`,
          subtitle: course.title,
        });
        pushActivity({
          audience: 'teacher',
          type: 'completed',
          title: `${student.name} completed "${lesson.title}"`,
          subtitle: course.title,
        });
        pushNotification({
          role: 'student',
          title: 'Lesson completed!',
          message: `Great work! You completed "${lesson.title}" in ${course.title}.`,
          type: 'success',
        });
        pushNotification({
          role: 'teacher',
          title: 'Student completed a lesson',
          message: `${student.name} completed "${lesson.title}" in ${course.title}.`,
          type: 'success',
        });
      }
    },
    [courses, pushActivity, pushNotification]
  );

  const createCourse = useCallback(
    (courseInput, teacher) => {
      const newCourse = {
        id: `course-${Date.now()}`,
        title: courseInput.title.trim(),
        description: courseInput.description.trim(),
        thumbnail: courseInput.thumbnail,
        category: courseInput.category,
        difficulty: courseInput.difficulty,
        tags: courseInput.tags || [],
        teacherId: teacher.id,
        teacherName: teacher.name,
        teacherAvatarColor: teacher.avatarColor || '#0FAF9A',
        baseEnrolmentCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
        rating: 5.0,
        lessons: [],
      };

      setCourses((prev) => [newCourse, ...prev]);

      pushActivity({
        audience: 'teacher',
        type: 'updated',
        title: `Created new course "${newCourse.title}"`,
        subtitle: `${newCourse.category} · ${newCourse.difficulty}`,
      });

      return newCourse;
    },
    [pushActivity]
  );

  const updateCourse = useCallback(
    (courseId, updates) => {
      let updatedCourse = null;
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          updatedCourse = { ...c, ...updates };
          return updatedCourse;
        })
      );

      if (updates.title) {
        pushActivity({
          audience: 'teacher',
          type: 'updated',
          title: `Updated "${updates.title}"`,
          subtitle: 'Course details saved',
        });
      }

      return updatedCourse;
    },
    [pushActivity]
  );

  const addLesson = useCallback(
    (courseId, lessonInput) => {
      const newLesson = {
        id: `lesson-${Date.now()}`,
        title: lessonInput.title.trim(),
        description: lessonInput.description.trim(),
        content: lessonInput.content,
        videoUrl: lessonInput.videoUrl?.trim() || '',
        duration: lessonInput.duration?.trim() || '15 min',
        order: Number(lessonInput.order) || 1,
      };

      let targetCourseTitle = '';
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          targetCourseTitle = c.title;
          const nextLessons = [...c.lessons, newLesson]
            .sort((a, b) => a.order - b.order)
            .map((l, idx) => ({ ...l, order: l.order || idx + 1 }));
          return { ...c, lessons: nextLessons };
        })
      );

      pushActivity({
        audience: 'teacher',
        type: 'lesson',
        title: `Added "${newLesson.title}"`,
        subtitle: targetCourseTitle || 'Course curriculum',
      });

      pushNotification({
        role: 'student',
        title: 'New lesson available',
        message: `"${newLesson.title}" was just added to ${targetCourseTitle || 'a course'}.`,
        type: 'info',
      });

      return newLesson;
    },
    [pushActivity, pushNotification]
  );

  const updateLesson = useCallback(
    (courseId, lessonId, updates) => {
      setCourses((prev) =>
        prev.map((c) => {
          if (c.id !== courseId) return c;
          const updatedLessons = c.lessons
            .map((l) => (l.id === lessonId ? { ...l, ...updates, order: Number(updates.order ?? l.order) } : l))
            .sort((a, b) => a.order - b.order);
          return { ...c, lessons: updatedLessons };
        })
      );

      pushActivity({
        audience: 'teacher',
        type: 'updated',
        title: `Updated lesson "${updates.title || 'Lesson'}"`,
        subtitle: 'Curriculum changes published',
      });
    },
    [pushActivity]
  );

  const deleteLesson = useCallback((courseId, lessonId) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const remaining = c.lessons
          .filter((l) => l.id !== lessonId)
          .sort((a, b) => a.order - b.order)
          .map((l, idx) => ({ ...l, order: idx + 1 }));
        return { ...c, lessons: remaining };
      })
    );

    setEnrolments((prev) =>
      prev.map((e) =>
        e.courseId === courseId
          ? { ...e, completedLessonIds: e.completedLessonIds.filter((id) => id !== lessonId) }
          : e
      )
    );
  }, []);

  const syncUserIdentity = useCallback((user) => {
    if (!user) return;
    if (user.role === 'teacher') {
      setCourses((prev) =>
        prev.map((c) =>
          c.teacherId === user.id ? { ...c, teacherName: user.name } : c
        )
      );
    } else {
      setEnrolments((prev) =>
        prev.map((e) =>
          e.studentId === user.id
            ? { ...e, studentName: user.name, studentEmail: user.email }
            : e
        )
      );
    }
  }, []);

  const markNotificationRead = useCallback((notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback((role) => {
    setNotifications((prev) =>
      prev.map((n) => (n.role === role ? { ...n, read: true } : n))
    );
  }, []);

  return (
    <LMSContext.Provider
      value={{
        courses,
        enrolments,
        activities,
        notifications,
        getCourseById,
        getStudentEnrolments,
        getEnrolment,
        getCourseEnrolmentCount,
        enrollInCourse,
        markLessonCompleted,
        createCourse,
        updateCourse,
        addLesson,
        updateLesson,
        deleteLesson,
        syncUserIdentity,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
}

export function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used within LMSProvider');
  return ctx;
}
