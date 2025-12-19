import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: String },
  type: { type: String, default: "Individual" },
  date: { type: String },
  time: { type: String },
  status: { type: String, default: "In Progress" },
}, { timestamps: true });

export default mongoose.model("Activity", activitySchema);
