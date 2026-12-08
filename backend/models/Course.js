
import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    content: {
      type: String,
      default: ""
    },

    videoUrl: {
      type: String,
      default: ""
    },

    duration: {
      type: Number,
      default: 0,
      min: 0
    },

    order: {
      type: Number,
      default: 1,
      min: 1
    }
  },
  { timestamps: true }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    thumbnail: {
      type: String,
      default: ""
    },

    category: {
      type: String,
      default: "General"
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner"
    },

    tags: [{ type: String, trim: true }],

    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    teacherName: {
      type: String,
      required: true
    },

    teacherAvatarColor: {
      type: String,
      default: "#7C3AED"
    },

    baseEnrolmentCount: {
      type: Number,
      default: 0,
      min: 0
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },

    lessons: [lessonSchema]
  },
  { timestamps: true }
);

courseSchema.index({
  title: "text",
  description: "text",
  category: "text"
});

export default mongoose.model("Course", courseSchema);
