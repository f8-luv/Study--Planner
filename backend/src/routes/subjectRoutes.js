import express from "express";
import Subject from "../models/Subjects.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

/* =========================
   CREATE SUBJECT
========================= */
router.post("/", protectRoute, async (req, res) => {
  try {
    const { title, teacher, day, time } = req.body;

    if (!title || !teacher) {
      return res.status(400).json({
        message: "Title and teacher are required",
      });
    }

    const newSubject = new Subject({
      user: req.user._id,
      title,
      teacher,
      day,
      time,
    });

    await newSubject.save();
    res.status(201).json(newSubject);
  } catch (error) {
    console.log("Create subject error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* =========================
   GET SUBJECTS (USER ONLY)
========================= */
router.get("/", protectRoute, async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json(subjects);
  } catch (error) {
    console.log("Get subjects error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* =========================
   UPDATE SUBJECT
========================= */
router.put("/", protectRoute, async (req, res) => {
  try {
    const { id, title, teacher, day, time } = req.body;

    const subject = await Subject.findById(id);
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    if (subject.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    subject.title = title;
    subject.teacher = teacher;
    subject.day = day;
    subject.time = time;

    await subject.save();
    res.status(200).json(subject);
  } catch (error) {
    console.log("Update subject error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* =========================
   DELETE SUBJECT
========================= */
router.delete("/:id", protectRoute, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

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
