import mongoose from "mongoose";

const ToDoSchema = new mongoose.Schema(
  {
    todo: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
  },
  { timestamps: true }
);

export const ToDo = mongoose.model("ToDo", ToDoSchema);
