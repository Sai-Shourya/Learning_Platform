export const typeDefs =`
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    avatarColor: String
    bio: String
    title: String
    learningGoal: String
    joinedAt: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Lesson {
    id: ID!
    title: String!
    description: String
    content: String
    videoUrl: String
    duration: Int
    order: Int
  }

  type Course {
    id: ID!
    title: String!
    description: String
    thumbnail: String
    category: String
    difficulty: String
    tags: [String!]!
    teacherId: ID!
    teacherName: String!
    teacherAvatarColor: String
    baseEnrolmentCount: Int
    enrolmentCount: Int!
    rating: Float
    lessons: [Lesson!]!
    createdAt: String
    updatedAt: String
  }

  type Enrollment {
    id: ID!
    studentId: ID!
    studentName: String!
    studentEmail: String!
    courseId: ID!
    enrolledAt: String
    completedLessonIds: [ID!]!
    completedCount: Int!
    totalLessons: Int!
    progress: Float!
    course: Course
  }

  type Activity {
    id: ID!
    audience: String!
    userId: ID
    type: String!
    title: String!
    subtitle: String
    timestamp: String
  }

  type Notification {
    id: ID!
    userId: ID!
    role: String!
    title: String!
    message: String!
    type: String
    read: Boolean!
    time: String
  }

  input SignupInput {
    name: String!
    email: String!
    password: String!
    role: String
  }

  input ProfileInput {
    name: String
    avatarColor: String
    bio: String
    title: String
    learningGoal: String
  }

  input CourseInput {
    title: String!
    description: String
    thumbnail: String
    category: String
    difficulty: String
    tags: [String!]
  }

  input CourseUpdateInput {
    title: String
    description: String
    thumbnail: String
    category: String
    difficulty: String
    tags: [String!]
  }

  input LessonInput {
    title: String!
    description: String
    content: String
    videoUrl: String
    duration: Int
    order: Int
  }

  input LessonUpdateInput {
    title: String
    description: String
    content: String
    videoUrl: String
    duration: Int
    order: Int
  }

  type Query {
    hello: String!
    me: User
    courses(
      search: String
      category: String
      difficulty: String
    ): [Course!]!
    course(id: ID!): Course
    myCourses: [Course!]!
    myEnrollments: [Enrollment!]!
    courseEnrollments(courseId: ID!): [Enrollment!]!
    activities(limit: Int): [Activity!]!
    notifications: [Notification!]!
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    updateProfile(input: ProfileInput!): User!

    createCourse(input: CourseInput!): Course!
    updateCourse(id: ID!, input: CourseUpdateInput!): Course!
    deleteCourse(id: ID!): Boolean!

    addLesson(courseId: ID!, input: LessonInput!): Course!
    updateLesson(
      courseId: ID!
      lessonId: ID!
      input: LessonUpdateInput!
    ): Course!
    deleteLesson(courseId: ID!, lessonId: ID!): Course!

    enrollInCourse(courseId: ID!): Enrollment!
    markLessonCompleted(courseId: ID!, lessonId: ID!): Enrollment!

    markNotificationRead(id: ID!): Notification!
    markAllNotificationsRead: Boolean!
  }
`;