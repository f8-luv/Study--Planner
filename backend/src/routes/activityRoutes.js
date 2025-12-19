import express from "express";
import Activity from "../models/Activity.js";

const router = express.Router();

// GET all activities
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find();
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new activity
router.post("/", async (req, res) => {
  const { title, description, subject, type, date, time, status } = req.body;

  const newActivity = new Activity({
    title,
    description,
    subject,
    type,
    date,
    time,
    status,
  });

  try {
    const savedActivity = await newActivity.save();
    res.status(201).json(savedActivity);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
