import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    teacher: {
      type: String,
      required: true,
    },
    day: {
      type: String,
      default: "N/A",
    },
    time: {
      type: String,
      default: "N/A",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);
