import express from "express";
import Subject from "../models/Subjects.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

/* =========================
   CREATE SUBJECT
========================= */
router.post("/", protectRoute, async (req, res) => {
  try {
    const { title, teacher, schedules } = req.body;

    const newSubject = new Subject({ user: req.user._id, title, teacher, schedules });
    await newSubject.save();

    res.status(201).json(newSubject);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "You already have a subject with this title." });
    }
    console.error("Create subject error:", error);
    res.status(500).json({ message: "Error creating subject" });
  }
});


/* =========================
   GET SUBJECTS (USER ONLY)
========================= */
router.get("/", protectRoute, async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(subjects);
  } catch (error) {
    console.log("Get subjects error:", error);
    res.status(500).json({ message: "Error fetching subjects" });
  }
});

/* =========================
   UPDATE SUBJECT
========================= */
router.put("/", protectRoute, async (req, res) => {
  try {
    const { id, title, teacher, schedules } = req.body;

    // Find the subject
    const subject = await Subject.findById(id);
    if (!subject) return res.status(404).json({ message: "Subject not found" });

    // Check ownership
    if (subject.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Validate required fields
    if (!title || !teacher || !schedules?.length) {
      return res.status(400).json({
        message: "Title, teacher, and at least one schedule are required",
      });
    }

    // Validate each schedule
    for (const schedule of schedules) {
      if (!schedule.day || !schedule.time) {
        return res.status(400).json({
          message: "Each schedule must have a day and time",
        });
      }
    }

    // Update fields
    subject.title = title.trim();
    subject.teacher = teacher;
    subject.schedules = schedules;

    // Save changes
    await subject.save();
    res.status(200).json(subject);

  } catch (error) {
    console.log("Update subject error:", error);

    // Handle duplicate title per user
    if (error.code === 11000) {
      return res.status(400).json({ message: "You already have a subject with this title." });
    }

    res.status(500).json({ message: "Internal server error" });
  }
});


/* =========================
   DELETE SUBJECT
========================= */
router.delete("/:id", protectRoute, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) return res.status(404).json({ message: "Subject not found" });

    if (subject.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    await subject.deleteOne();
    res.status(200).json({ message: "Subject deleted successfully" });
  } catch (error) {
    console.log("Delete subject error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
