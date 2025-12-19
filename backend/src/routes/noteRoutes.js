import express from "express";
import { Note } from "../models/Note.js";

const router = express.Router();

/* CREATE NOTE */
router.post("/", async (req, res) => {
  try {
    const { subjectTitle, title, content, date } = req.body;

    const note = await Note.create({
      subjectTitle,
      title,
      content,
      date,
    });

    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* GET NOTES BY SUBJECT */
router.get("/:subjectTitle", async (req, res) => {
  try {
    const notes = await Note.find({
      subjectTitle: req.params.subjectTitle,
    }).sort({ createdAt: -1 });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* GET SINGLE NOTE BY ID */
router.get("/note/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* UPDATE NOTE */
router.put("/:id", async (req, res) => {
  try {
    const { title, content, date, subjectTitle } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, date, subjectTitle },
      { new: true }
    );

    if (!updatedNote) return res.status(404).json({ message: "Note not found" });

    res.json(updatedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* DELETE NOTE */
router.delete("/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
