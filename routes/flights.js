const express = require("express");
const router = express.Router();
const Flight = require("../models/flight");

// Get all flights
router.get("/", async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new flight
router.post("/", async (req, res) => {
  const flight = new Flight(req.body);
  try {
    const savedFlight = await flight.save();
    res.status(201).json(savedFlight);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
