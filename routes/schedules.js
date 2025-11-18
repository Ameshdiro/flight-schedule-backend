const express = require("express");
const router = express.Router();
const Schedule = require("../models/schedule");

// Get all schedules
router.get("/", async (req, res) => {
  try {
    const schedules = await Schedule.find().populate("flight");
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new schedule
router.post("/", async (req, res) => {
  const schedule = new Schedule(req.body);
  try {
    const savedSchedule = await schedule.save();
    res.status(201).json(savedSchedule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
