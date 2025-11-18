const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    flight: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flight",
      required: true,
    },
    date: { type: Date, required: true },
    availableSeats: { type: Number, default: 100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Schedule", scheduleSchema);
