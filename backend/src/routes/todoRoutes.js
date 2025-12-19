import express from "express";
import { ToDo } from "../models/Todo.js";

const router = express.Router();

/* ---------- CREATE ToDo ---------- */
router.post("/", async (req, res) => {
  try {
    const { todo, startDate, endDate } = req.body;
    const newToDo = await ToDo.create({ todo, startDate, endDate });
    res.status(201).json(newToDo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------- GET ALL ToDos ---------- */
router.get("/", async (req, res) => {
  try {
    const todos = await ToDo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------- GET SINGLE ToDo ---------- */
router.get("/:id", async (req, res) => {
  try {
    const todo = await ToDo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "ToDo not found" });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------- UPDATE ToDo ---------- */
router.put("/:id", async (req, res) => {
  try {
    const { todo, startDate, endDate } = req.body;
    const updatedToDo = await ToDo.findByIdAndUpdate(
      req.params.id,
      { todo, startDate, endDate },
      { new: true }
    );
    if (!updatedToDo) return res.status(404).json({ message: "ToDo not found" });
    res.json(updatedToDo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------- DELETE ToDo ---------- */
router.delete("/:id", async (req, res) => {
  try {
    await ToDo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
