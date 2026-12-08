
import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    audience: {
      type: String,
      enum: ["student", "teacher", "all"],
      default: "all"
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    type: {
      type: String,
      default: "general"
    },

    title: {
      type: String,
      required: true
    },

    subtitle: {
      type: String,
      default: ""
    },

    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
