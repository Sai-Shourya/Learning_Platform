
import mongoose from "mongoose"
import User from "../models/User.js"
import Course from "../models/Course.js"
import Enrollment from "../models/Enrollment.js"
import Activity from "../models/Activity.js"
import Notification from "../models/Notification.js"
import {generateToken} from "../generatingToken.js"
import {requireAuth,requireRole} from "../auth.js"

const idOf=(value)=>String(value?._id||value?.id||value)

async function addActivity(data) {
  return Activity.create(data)
}

async function findOwnedCourse(courseId, teacherId) {
  if (!mongoose.isValidObjectId(courseId)) {
    throw new Error("Invalid course ID.")
  }
  const course=await Course.findById(courseId)
  if (!course){
    throw new Error("Course not found.")
  }

  if (idOf(course.teacherId)!==idOf(teacherId)){
    throw new Error("You are not allowed to modify this course.")
  }
  return course
}


export const resolvers = {
  Query: {
    hello: () => "Welcome to LearnSpace GraphQL API",
    me: (parent,args,context) => {
      return context.user
    },
 
    courses: async (parent,args)=>{
      const {search,category,difficulty}=args
      const filter={}
      if (category) {
        filter.category=category
      }
      if (difficulty) {
        filter.difficulty=difficulty
      }

      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },   //given by copilot, have to understand
          { category: { $regex: search, $options: "i" } }
        ];
      }
      return Course.find(filter).sort({ createdAt: -1 });
    },

    course: async (parent,args)=>{
      const course=await Course.findById(args.id)
      if (!course) {
        throw new Error("Course not found.")
      }
      return course
    },

    myCourses: async (parent,args,context)=>{
      requireRole(context.user, "teacher")
      return Course.find({
        teacherId: context.user._id
      }).sort({createdAt:-1 })
    },

    myEnrollments: async (parent,args,context) => {
      requireRole(context.user, "student")
      return Enrollment.find({studentId: context.user._id}).sort({ enrolledAt: -1 });
    },

    courseEnrollments:async (parent,args,context)=>{
      requireRole(context.user,"teacher")
      await findOwnedCourse(args.courseId,context.user._id)
      return Enrollment.find({courseId: args.courseId}).sort({ enrolledAt: -1 });
    },

    activities: async (parent,args,context)=>{                  //given by copilot, have to understand
      const limit=Math.min(Math.max(args.limit || 20, 1), 100)
      let filter={audience:"all" };

      if (context.user) {
        filter = {
          $or: [
            { audience: "all" },
            { audience: context.user.role },
            { userId: context.user._id }
          ]
        };
      }
      return Activity.find(filter)
        .sort({ timestamp: -1 })
        .limit(limit);
    },

    notifications: async (parent, args, context) => {

      requireAuth(context.user);

      return Notification.find({
        userId: context.user._id
      }).sort({ time: -1 });
    }

  },

  Mutation: {

    signup: async (parent, args) => {

      const input=args.input
      const name=input.name.trim();
      const email=input.email.trim().toLowerCase()
      const password=input.password
      const role=input.role||"student"

      if (!name) {
        throw new Error("Name is required.")
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Please enter a valid email address.");
      }  //given by copilot, have to understand

      if (password.length<6) {
        throw new Error("Password must contain at least 6 characters.")
      }

      if (role!=="student" &&role!=="teacher") {
        throw new Error("Invalid user role.");
      }

      const existingUser=await User.findOne({ email });

      if(existingUser){
        throw new Error("An account with this email already exists.");
      }
      const user = await User.create({name,email,password,role})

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


    login: async (parent, args) => {

      const email = args.email.trim().toLowerCase()
      const password = args.password
      const user = await User.findOne({ email }).select("+password")

      if (!user) {
        throw new Error("Invalid email or password.");
      }
      const isPasswordCorrect = await user.comparePassword(password)
      if (!isPasswordCorrect) {
        throw new Error("Invalid email or password.");
      }

      return {
        token: generateToken(user._id),
        user
      };
    },


    updateProfile: async (parent, args, context) => {
      requireAuth(context.user)
      const user = context.user
      const input = args.input
      const allowedFields = [
        "name",
        "email",
        "avatarColor",
        "bio",
        "title",
        "learningGoal"
      ]
      for (const field of allowedFields){
        if (input[field] !== undefined) {
          if (field === "email") {
            user.email = input.email.trim().toLowerCase();
          } else {
            user[field] = input[field];
          }
        }
      }


      if (input.email!==undefined) {

        if (!user.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
          throw new Error("Please enter a valid email address.")
        }
        const existingUser = await User.findOne({
          email: user.email,
          _id: { $ne: user._id }
        })
        if (existingUser) {
          throw new Error("An account with this email already exists.")
        }
      }
      await user.save();

      if (input.name!==undefined&&user.role==="teacher") {

        await Course.updateMany(
          {teacherId: user._id},
          {$set:{teacherName:user.name}}
        );
      }

      if (input.name!==undefined&&user.role==="student"){
        await Enrollment.updateMany(
          {studentId: user._id},
          {$set:{ studentName: user.name } }
        )
      }

      return user
    },

    createCourse: async (parent, args, context) => {
      requireRole(context.user, "teacher");
      const user = context.user;
      const course = await Course.create({
        ...args.input,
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


    updateCourse: async (parent, args, context) => {
      requireRole(context.user, "teacher")
      const course=await findOwnedCourse(
        args.id,
        context.user._id
      )
      Object.assign(course,args.input)
      await course.save()
      return course
    },


    deleteCourse:async (parent, args, context)=>{
      requireRole(context.user, "teacher")
      const course = await findOwnedCourse(
        args.id,
        context.user._id
      )
      await Course.findByIdAndDelete(args.id)
      await Enrollment.deleteMany({
        courseId: course._id
      })
      return true
    },


    addLesson: async (parent, args, context)=>{
      requireRole(context.user,"teacher")
      const course = await findOwnedCourse(
        args.courseId,
        context.user._id
      )
      course.lessons.push(args.input)
      await course.save()
      return course
    },

    updateLesson:async (parent, args, context) =>{
      requireRole(context.user, "teacher")
      const course = await findOwnedCourse(
        args.courseId,
        context.user._id
      )
      const lesson = course.lessons.id(args.lessonId)
      if (!lesson) {
        throw new Error("Lesson not found.")
      }
      Object.assign(lesson, args.input)
      await course.save()
      return course
    },


    deleteLesson: async (parent, args, context)=>{
      requireRole(context.user,"teacher")
      const course = await findOwnedCourse(
        args.courseId,
        context.user._id
      )
      const lesson = course.lessons.id(args.lessonId)
      if (!lesson) {
        throw new Error("Lesson not found.");
      }
      lesson.deleteOne()
      await course.save()

      await Enrollment.updateMany(
        {courseId:course._id},
        {$pull: {completedLessonIds:args.lessonId}}
      )

      return course
    },


    enrollInCourse: async (parent, args, context) => {
      requireRole(context.user, "student")
      const user = context.user
      const courseId = args.courseId

      if (!mongoose.isValidObjectId(courseId)) {
        throw new Error("Invalid course ID.");
      }
      const course = await Course.findById(courseId)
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
        studentId:user._id,
        studentName:user.name,
        studentEmail:user.email,
        courseId
      });

      await Notification.create({
        userId:course.teacherId,
        role:"teacher",
        title:"New course enrollment",
        message:`${user.name} enrolled in ${course.title}`,
        type:"enrollment"
      })
      return enrollment
    },


    markLessonCompleted: async (parent, args, context)=>{
      requireRole(context.user, "student")
      const user = context.user
      const courseId = args.courseId
      const lessonId = args.lessonId

      if (
        !mongoose.isValidObjectId(courseId)||
        !mongoose.isValidObjectId(lessonId)
      ) {
        throw new Error("Invalid course or lesson ID.")
      }
      const course=await Course.findById(courseId)

      if (!course) {
        throw new Error("Course not found.")
      }
      const lesson = course.lessons.id(lessonId)
      if (!lesson) {
        throw new Error("Lesson not found.")
      }

      const enrollment = await Enrollment.findOne({
        studentId: user._id,
        courseId
      })

      if (!enrollment){
        throw new Error("You are not enrolled in this course.");
      }


      const alreadyCompleted=enrollment.completedLessonIds.some(
        (id)=>idOf(id)===idOf(lessonId)
      )

      if (!alreadyCompleted) {
        enrollment.completedLessonIds.push(lessonId)
        await enrollment.save()
      }

      return enrollment
    },

    markNotificationRead: async (parent, args, context) => {

      requireAuth(context.user)
      const notification = await Notification.findOne({
        _id: args.id,
        userId: context.user._id
      })

      if (!notification) {
        throw new Error("Notification not found.");
      }
      notification.read = true
      await notification.save()
      return notification
    },

    markAllNotificationsRead: async (parent, args, context) => {
      requireAuth(context.user)
      await Notification.updateMany(
        {
          userId: context.user._id,
          read: false
        },
        {
          $set:{read:true }
        }
      )

      return true
    }

  },

  User: {
    id:(user) => idOf(user._id),
    joinedAt:(user) => user.joinedAt?.toISOString() || null
  },


  Course: {
    id: (course) => idOf(course._id),
    teacherId: (course) =>idOf(course.teacherId),
    enrolmentCount: async (course) => {
      return Enrollment.countDocuments({
        courseId: course._id
      })
    },
    createdAt:(course)=>course.createdAt?.toISOString()||null,
    updatedAt:(course)=>course.updatedAt?.toISOString()||null,
    lessons:(course)=>course.lessons||[]
  },


  Lesson: {
    id: (lesson) => idOf(lesson._id)
  },

  Enrollment: {
    id: (enrollment) => idOf(enrollment._id),
    studentId: (enrollment) => idOf(enrollment.studentId),
    courseId: (enrollment) => idOf(enrollment.courseId),
    completedLessonIds: (enrollment) => {
      return enrollment.completedLessonIds.map(idOf);
    },
    completedCount: (enrollment) => {
      return enrollment.completedLessonIds.length;
    },
    totalLessons: async (enrollment) => {
      const course = await Course.findById(enrollment.courseId)
      return course ? course.lessons.length : 0
    },

    progress: async (enrollment) => {
      const course = await Course.findById(enrollment.courseId)
      const totalLessons = course ? course.lessons.length : 0
      if (totalLessons === 0) {
        return 0
      }
      const completed = enrollment.completedLessonIds.length
      return Math.round((completed / totalLessons) * 100)
    },

    course: (enrollment) => {
      return Course.findById(enrollment.courseId)
    },

    enrolledAt: (enrollment) => {
      return enrollment.enrolledAt?.toISOString() || null
    }

  },


  Activity: {
    id: (activity) => idOf(activity._id),
    userId: (activity) => {
      return activity.userId ? idOf(activity.userId) : null
    },

    timestamp: (activity) => {
      return activity.timestamp?.toISOString() || null
    }

  },

  Notification: {

    id:(notification) => idOf(notification._id),
    userId:(notification) => idOf(notification.userId),
    time:(notification) => {
      return notification.time?.toISOString() || null;
    }

  }

}
