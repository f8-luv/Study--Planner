import mongoose from "mongoose";

const NoteSchema = new mongoose.Schema(
  {
    subjectTitle: { type: String, required: true },
    title: { type: String, required: true },
    content: { type: String, default: "" },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

export const Note = mongoose.model("Note", NoteSchema);
