import mongoose from "mongoose";

import User from "../models/User.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import Activity from "../models/Activity.js";
import Notification from "../models/Notification.js";

import { generateToken } from "../generatingToken.js";
import { requireAuth, requireRole } from "../auth.js";

const idOf = (value) => String(value?._id ?? value?.id ?? value);

async function addActivity(data) {
  return Activity.create(data);
}

async function findOwnedCourse(courseId, teacherId) {
  if (!mongoose.isValidObjectId(courseId)) {
    throw new Error("Invalid course ID.");
  }

  const course = await Course.findById(courseId);

  if (!course) {
    throw new Error("Course not found.");
  }

  if (idOf(course.teacherId) !== idOf(teacherId)) {
    throw new Error("You are not allowed to modify this course.");
  }

  return course;
}

export const resolvers = {
  Query: {
    hello: () => "Welcome to LearnSpace GraphQL API!",

    me: (_, __, { user }) => user,

    courses: async (_, { search, category, difficulty }) => {
      const filter = {};

      if (category) {
        filter.category = category;
      }

      if (difficulty) {
        filter.difficulty = difficulty;
      }

      if (search) {
        const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.$or = [
          { title: { $regex: safeSearch, $options: "i" } },
          { description: { $regex: safeSearch, $options: "i" } },
          { category: { $regex: safeSearch, $options: "i" } }
        ];
      }

      return Course.find(filter).sort({ createdAt: -1 });
    },

    course: async (_, { id }) => {
      if (!mongoose.isValidObjectId(id)) {
        throw new Error("Invalid course ID.");
      }

      return Course.findById(id);
    },

    myCourses: async (_, __, { user }) => {
      requireRole(user, "teacher");

      return Course.find({ teacherId: user._id }).sort({
        createdAt: -1
      });
    },

    myEnrollments: async (_, __, { user }) => {
      requireRole(user, "student");

      return Enrollment.find({ studentId: user._id }).sort({
        enrolledAt: -1
      });
    },

    courseEnrollments: async (_, { courseId }, { user }) => {
      requireRole(user, "teacher");

      await findOwnedCourse(courseId, user._id);

      return Enrollment.find({ courseId }).sort({
        enrolledAt: -1
      });
    },

    activities: async (_, { limit = 20 }, { user }) => {
      const safeLimit = Math.min(Math.max(limit, 1), 100);

      let filter;

      if (!user) {
        filter = { audience: "all" };
      } else {
        filter = {
          $or: [
            { audience: "all" },
            { audience: user.role },
            { userId: user._id }
          ]
        };
      }

      return Activity.find(filter)
        .sort({ timestamp: -1 })
        .limit(safeLimit);
    },

    notifications: async (_, __, { user }) => {
      requireAuth(user);

      return Notification.find({ userId: user._id }).sort({
        time: -1
      });
    }
  },

  Mutation: {
    signup: async (_, { input }) => {
      const name = input.name.trim();
      const email = input.email.trim().toLowerCase();
      const password = input.password;
      const role = input.role || "student";

      if (!name) {
        throw new Error("Name is required.");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Please enter a valid email address.");
      }

      if (password.length < 6) {
        throw new Error("Password must contain at least 6 characters.");
      }

      if (!["student", "teacher"].includes(role)) {
        throw new Error("Invalid user role.");
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        throw new Error("An account with this email already exists.");
      }

      const user = await User.create({
        name,
        email,
        password,
        role
      });

      await addActivity({
        audience: role,
        userId: user._id,
        type: "signup",
        title: `${name} joined LearnSpace`,
        subtitle: "Welcome to LearnSpace"
      });

      return {
        token: generateToken(user._id),
        user
      };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({
        email: email.trim().toLowerCase()
      }).select("+password");

      if (!user) {
        throw new Error("Invalid email or password.");
      }

      const isPasswordCorrect = await user.comparePassword(password);

      if (!isPasswordCorrect) {
        throw new Error("Invalid email or password.");
      }

      return {
        token: generateToken(user._id),
        user
      };
    },

    updateProfile: async (_, { input }, { user }) => {
      requireAuth(user);

      const allowedFields = [
        "name",
        "avatarColor",
        "bio",
        "title",
        "learningGoal"
      ];

      for (const field of allowedFields) {
        if (input[field] !== undefined) {
          user[field] = input[field];
        }
      }

      await user.save();

      return user;
    },

    createCourse: async (_, { input }, { user }) => {
      requireRole(user, "teacher");

      const course = await Course.create({
        ...input,
        teacherId: user._id,
        teacherName: user.name,
        teacherAvatarColor: user.avatarColor
      });

      await addActivity({
        audience: "all",
        userId: user._id,
        type: "course_created",
        title: `${user.name} created a new course`,
        subtitle: course.title
      });

      return course;
    },

    updateCourse: async (_, { id, input }, { user }) => {
      requireRole(user, "teacher");

      const course = await findOwnedCourse(id, user._id);

      Object.assign(course, input);

      await course.save();

      return course;
    },

    deleteCourse: async (_, { id }, { user }) => {
      requireRole(user, "teacher");

      const course = await findOwnedCourse(id, user._id);

      await Course.findByIdAndDelete(id);

      await Enrollment.deleteMany({ courseId: course._id });

      return true;
    },

    addLesson: async (_, { courseId, input }, { user }) => {
      requireRole(user, "teacher");

      const course = await findOwnedCourse(courseId, user._id);

      course.lessons.push(input);

      await course.save();

      return course;
    },

    updateLesson: async (_, { courseId, lessonId, input }, { user }) => {
      requireRole(user, "teacher");

      const course = await findOwnedCourse(courseId, user._id);

      const lesson = course.lessons.id(lessonId);

      if (!lesson) {
        throw new Error("Lesson not found.");
      }

      Object.assign(lesson, input);

      await course.save();

      return course;
    },

    deleteLesson: async (_, { courseId, lessonId }, { user }) => {
      requireRole(user, "teacher");

      const course = await findOwnedCourse(courseId, user._id);

      const lesson = course.lessons.id(lessonId);

      if (!lesson) {
        throw new Error("Lesson not found.");
      }

      lesson.deleteOne();

      await course.save();

      await Enrollment.updateMany(
        { courseId: course._id },
        { $pull: { completedLessonIds: lessonId } }
      );

      return course;
    },

    enrollInCourse: async (_, { courseId }, { user }) => {
      requireRole(user, "student");

      if (!mongoose.isValidObjectId(courseId)) {
        throw new Error("Invalid course ID.");
      }

      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error("Course not found.");
      }

      const existingEnrollment = await Enrollment.findOne({
        studentId: user._id,
        courseId
      });

      if (existingEnrollment) {
        throw new Error("You are already enrolled in this course.");
      }

      const enrollment = await Enrollment.create({
        studentId: user._id,
        studentName: user.name,
        studentEmail: user.email,
        courseId
      });

      await Notification.create({
        userId: course.teacherId,
        role: "teacher",
        title: "New course enrollment",
        message: `${user.name} enrolled in ${course.title}`,
        type: "enrollment"
      });

      return enrollment;
    },

    markLessonCompleted: async (
      _,
      { courseId, lessonId },
      { user }
    ) => {
      requireRole(user, "student");

      if (
        !mongoose.isValidObjectId(courseId) ||
        !mongoose.isValidObjectId(lessonId)
      ) {
        throw new Error("Invalid course or lesson ID.");
      }

      const course = await Course.findById(courseId);

      if (!course) {
        throw new Error("Course not found.");
      }

      const lesson = course.lessons.id(lessonId);

      if (!lesson) {
        throw new Error("Lesson not found.");
      }

      const enrollment = await Enrollment.findOne({
        studentId: user._id,
        courseId
      });

      if (!enrollment) {
        throw new Error("You are not enrolled in this course.");
      }

      const alreadyCompleted = enrollment.completedLessonIds.some(
        (id) => idOf(id) === idOf(lessonId)
      );

      if (!alreadyCompleted) {
        enrollment.completedLessonIds.push(lessonId);
        await enrollment.save();
      }

      return enrollment;
    },

    markNotificationRead: async (_, { id }, { user }) => {
      requireAuth(user);

      const notification = await Notification.findOne({
        _id: id,
        userId: user._id
      });

      if (!notification) {
        throw new Error("Notification not found.");
      }

      notification.read = true;

      await notification.save();

      return notification;
    },

    markAllNotificationsRead: async (_, __, { user }) => {
      requireAuth(user);

      await Notification.updateMany(
        { userId: user._id, read: false },
        { $set: { read: true } }
      );

      return true;
    }
  },

  User: {
    id: (user) => idOf(user._id),
    joinedAt: (user) => user.joinedAt?.toISOString() || null
  },

  Course: {
    id: (course) => idOf(course._id),

    teacherId: (course) => idOf(course.teacherId),

    enrolmentCount: async (course) => {
      const count = await Enrollment.countDocuments({
        courseId: course._id
      });

      return (course.baseEnrolmentCount || 0) + count;
    },

    createdAt: (course) => course.createdAt?.toISOString() || null,

    updatedAt: (course) => course.updatedAt?.toISOString() || null,

    lessons: (course) => course.lessons || []
  },

  Lesson: {
    id: (lesson) => idOf(lesson._id)
  },

  Enrollment: {
    id: (enrollment) => idOf(enrollment._id),

    studentId: (enrollment) => idOf(enrollment.studentId),

    courseId: (enrollment) => idOf(enrollment.courseId),

    completedLessonIds: (enrollment) =>
      enrollment.completedLessonIds.map(idOf),

    completedCount: (enrollment) =>
      enrollment.completedLessonIds.length,

    totalLessons: async (enrollment) => {
      const course = await Course.findById(enrollment.courseId);

      return course?.lessons.length || 0;
    },

    progress: async (enrollment) => {
      const course = await Course.findById(enrollment.courseId);

      const totalLessons = course?.lessons.length || 0;

      if (totalLessons === 0) {
        return 0;
      }

      return Math.round(
        (enrollment.completedLessonIds.length / totalLessons) * 100
      );
    },

    course: (enrollment) => Course.findById(enrollment.courseId),

    enrolledAt: (enrollment) =>
      enrollment.enrolledAt?.toISOString() || null
  },

  Activity: {
    id: (activity) => idOf(activity._id),

    userId: (activity) =>
      activity.userId ? idOf(activity.userId) : null,

    timestamp: (activity) =>
      activity.timestamp?.toISOString() || null
  },

  Notification: {
    id: (notification) => idOf(notification._id),

    userId: (notification) => idOf(notification.userId),

    time: (notification) =>
      notification.time?.toISOString() || null
  }
};