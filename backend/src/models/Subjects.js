import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  day: { type: String, required: true },
  time: { type: String, required: true },
});

const subjectSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    teacher: { type: String, required: true },
    schedules: { type: [scheduleSchema], required: true },
  },
  { timestamps: true }
);

// Prevent same user from creating duplicate subject titles
subjectSchema.index({ user: 1, title: 1 }, { unique: true });

export default mongoose.model("Subjects", subjectSchema);
