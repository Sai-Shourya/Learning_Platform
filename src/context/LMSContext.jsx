import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  COURSE_FIELDS,
  ENROLLMENT_FIELDS,
  graphqlRequest,
} from '../api/graphql';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const LMSContext = createContext(null);

const COURSE_LIST_QUERY = `query Courses { courses { ${COURSE_FIELDS} } }`;
const TEACHER_COURSES_QUERY = `query MyCourses { myCourses { ${COURSE_FIELDS} } }`;
const STUDENT_ENROLLMENTS_QUERY = `query MyEnrollments { myEnrollments { ${ENROLLMENT_FIELDS} } }`;
const ACTIVITIES_QUERY = `query Activities($limit: Int) {
  activities(limit: $limit) { id audience userId type title subtitle timestamp }
}`;
const NOTIFICATIONS_QUERY = `query Notifications {
  notifications { id userId role title message type read time }
}`;
const TEACHER_ENROLLMENTS_QUERY = `query CourseEnrollments($courseId: ID!) {
  courseEnrollments(courseId: $courseId) { ${ENROLLMENT_FIELDS} }
}`;

function normalizeCourse(course) {
  return {
    ...course,
    lessons: (course.lessons || []).map((lesson) => ({
      ...lesson,
      duration:
        typeof lesson.duration === 'number' ? `${lesson.duration} min` : lesson.duration || '',
    })),
  };
}

function toApiLesson(lesson) {
  const parsedDuration = Number.parseInt(lesson.duration, 10);
  return {
    ...lesson,
    duration: Number.isFinite(parsedDuration) ? parsedDuration : 0,
  };
}

export function LMSProvider({ children }) {
  const { currentUser, ready: authReady } = useAuth();
  const { addToast } = useToast();
  const [courses, setCourses] = useState([]);
  const [enrolments, setEnrolments] = useState([]);
  const [activities, setActivities] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const loadSequence = useRef(0);

  const loadData = useCallback(async () => {
    const sequence = ++loadSequence.current;
    setLoading(true);
    setError('');
    try {
      const courseQuery =
        currentUser?.role === 'teacher' ? TEACHER_COURSES_QUERY : COURSE_LIST_QUERY;
      const requests = [
        graphqlRequest(courseQuery),
        currentUser?.role === 'student'
          ? graphqlRequest(STUDENT_ENROLLMENTS_QUERY).then((data) => data.myEnrollments)
          : Promise.resolve([]),
        graphqlRequest(ACTIVITIES_QUERY, { limit: 20 }),
        currentUser ? graphqlRequest(NOTIFICATIONS_QUERY) : Promise.resolve({ notifications: [] }),
      ];

      const [courseData, studentEnrollments, activityData, notificationData] =
        await Promise.all(requests);
      const loadedCourses = (courseData.courses || courseData.myCourses || []).map(normalizeCourse);
      let loadedEnrollments = studentEnrollments;

      if (currentUser?.role === 'teacher' && loadedCourses.length) {
        const courseEnrollmentData = await Promise.all(
          loadedCourses.map((course) =>
            graphqlRequest(TEACHER_ENROLLMENTS_QUERY, { courseId: course.id }).then(
              (data) => data.courseEnrollments
            )
          )
        );
        loadedEnrollments = courseEnrollmentData.flat();
      }

      if (sequence !== loadSequence.current) return;
      setCourses(loadedCourses);
      setEnrolments(loadedEnrollments);
      setActivities(activityData.activities);
      setNotifications(notificationData.notifications);
    } catch (loadError) {
      if (sequence !== loadSequence.current) return;
      setError(loadError.message);
      addToast(`Unable to load LearnSpace data: ${loadError.message}`, 'error');
    } finally {
      if (sequence === loadSequence.current) setLoading(false);
    }
  }, [currentUser, addToast]);

  useEffect(() => {
    if (authReady) {
      setCourses([]);
      setEnrolments([]);
      setActivities([]);
      setNotifications([]);
      loadData();
    }
  }, [authReady, loadData]);

  const getCourseById = useCallback(
    (courseId) => courses.find((course) => course.id === courseId) || null,
    [courses]
  );

  const getStudentEnrolments = useCallback(
    (studentId) => enrolments.filter((enrolment) => enrolment.studentId === studentId),
    [enrolments]
  );

  const getEnrolment = useCallback(
    (courseId, studentId) =>
      enrolments.find(
        (enrolment) => enrolment.courseId === courseId && enrolment.studentId === studentId
      ) || null,
    [enrolments]
  );

  const getCourseEnrolmentCount = useCallback(
    (course) => course?.enrolmentCount || 0,
    []
  );

  const replaceCourse = useCallback((course) => {
    const normalizedCourse = normalizeCourse(course);
    setCourses((previous) => [
      normalizedCourse,
      ...previous.filter((item) => item.id !== normalizedCourse.id),
    ]);
    return normalizedCourse;
  }, []);

  const enrollInCourse = useCallback(
    async (courseId) => {
      const { enrollInCourse: enrolment } = await graphqlRequest(
        `mutation EnrollInCourse($courseId: ID!) {
          enrollInCourse(courseId: $courseId) { ${ENROLLMENT_FIELDS} }
        }`,
        { courseId }
      );
      setEnrolments((previous) => [enrolment, ...previous.filter((item) => item.id !== enrolment.id)]);
      setCourses((previous) =>
        previous.map((course) =>
          course.id === courseId
            ? { ...course, enrolmentCount: (course.enrolmentCount || 0) + 1 }
            : course
        )
      );
      return enrolment;
    },
    []
  );

  const markLessonCompleted = useCallback(async (courseId, lessonId) => {
    const { markLessonCompleted: enrolment } = await graphqlRequest(
      `mutation MarkLessonCompleted($courseId: ID!, $lessonId: ID!) {
        markLessonCompleted(courseId: $courseId, lessonId: $lessonId) { ${ENROLLMENT_FIELDS} }
      }`,
      { courseId, lessonId }
    );
    setEnrolments((previous) => [
      enrolment,
      ...previous.filter((item) => item.id !== enrolment.id),
    ]);
    return enrolment;
  }, []);

  const createCourse = useCallback(
    async (courseInput) => {
      const { createCourse: course } = await graphqlRequest(
        `mutation CreateCourse($input: CourseInput!) {
          createCourse(input: $input) { ${COURSE_FIELDS} }
        }`,
        { input: courseInput }
      );
      return replaceCourse(course);
    },
    [replaceCourse]
  );

  const updateCourse = useCallback(
    async (courseId, updates) => {
      const { updateCourse: course } = await graphqlRequest(
        `mutation UpdateCourse($id: ID!, $input: CourseUpdateInput!) {
          updateCourse(id: $id, input: $input) { ${COURSE_FIELDS} }
        }`,
        { id: courseId, input: updates }
      );
      return replaceCourse(course);
    },
    [replaceCourse]
  );

  const addLesson = useCallback(
    async (courseId, lessonInput) => {
      const { addLesson: course } = await graphqlRequest(
        `mutation AddLesson($courseId: ID!, $input: LessonInput!) {
          addLesson(courseId: $courseId, input: $input) { ${COURSE_FIELDS} }
        }`,
        { courseId, input: toApiLesson(lessonInput) }
      );
      const updatedCourse = replaceCourse(course);
      return updatedCourse.lessons[updatedCourse.lessons.length - 1];
    },
    [replaceCourse]
  );

  const updateLesson = useCallback(
    async (courseId, lessonId, updates) => {
      const { updateLesson: course } = await graphqlRequest(
        `mutation UpdateLesson($courseId: ID!, $lessonId: ID!, $input: LessonUpdateInput!) {
          updateLesson(courseId: $courseId, lessonId: $lessonId, input: $input) { ${COURSE_FIELDS} }
        }`,
        { courseId, lessonId, input: toApiLesson(updates) }
      );
      return replaceCourse(course);
    },
    [replaceCourse]
  );

  const deleteLesson = useCallback(async (courseId, lessonId) => {
    await graphqlRequest(
      `mutation DeleteLesson($courseId: ID!, $lessonId: ID!) {
        deleteLesson(courseId: $courseId, lessonId: $lessonId)
      }`,
      { courseId, lessonId }
    );
    setCourses((previous) =>
      previous.map((course) =>
        course.id === courseId
          ? {
              ...course,
              lessons: course.lessons
                .filter((lesson) => lesson.id !== lessonId)
                .map((lesson, index) => ({ ...lesson, order: index + 1 })),
            }
          : course
      )
    );
    setEnrolments((previous) =>
      previous.map((enrolment) =>
        enrolment.courseId === courseId
          ? {
              ...enrolment,
              completedLessonIds: enrolment.completedLessonIds.filter((id) => id !== lessonId),
            }
          : enrolment
      )
    );
  }, []);

  const markNotificationRead = useCallback(async (notificationId) => {
    const { markNotificationRead: notification } = await graphqlRequest(
      `mutation MarkNotificationRead($id: ID!) {
        markNotificationRead(id: $id) { id userId role title message type read time }
      }`,
      { id: notificationId }
    );
    setNotifications((previous) =>
      previous.map((item) => (item.id === notification.id ? notification : item))
    );
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    await graphqlRequest('mutation MarkAllNotificationsRead { markAllNotificationsRead }');
    setNotifications((previous) => previous.map((item) => ({ ...item, read: true })));
  }, []);

  const value = useMemo(
    () => ({
      courses,
      enrolments,
      activities,
      notifications,
      loading,
      error,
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
      markNotificationRead,
      markAllNotificationsRead,
      reload: loadData,
    }),
    [
      courses,
      enrolments,
      activities,
      notifications,
      loading,
      error,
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
      markNotificationRead,
      markAllNotificationsRead,
      loadData,
    ]
  );

  return <LMSContext.Provider value={value}>{children}</LMSContext.Provider>;
}

export function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used within LMSProvider');
  return ctx;
}
