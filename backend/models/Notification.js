
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    role: {
      type: String,
      enum: ["student", "teacher"],
      required: true
    },

    title: {
      type: String,
      required: true
    },

    message: {
      type: String,
      default: ""
    },

    type: {
      type: String,
      default: "general"
    },

    read: {
      type: Boolean,
      default: false
    },

    time: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
