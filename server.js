const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/flightdb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/flights", require("./routes/flights"));
app.use("/users", require("./routes/users"));
app.use("/schedules", require("./routes/schedules"));

// Auto-select free port
const DEFAULT_PORT = 5001;
const server = app.listen(DEFAULT_PORT, () => {
  console.log(`Server listening on port ${server.address().port}`);
});

// Handle EADDRINUSE automatically
server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`Port ${DEFAULT_PORT} is in use, trying a random free port...`);
    const newServer = app.listen(0, () => {
      console.log(`Server running on free port ${newServer.address().port}`);
    });
  } else {
    console.error(err);
  }
});
