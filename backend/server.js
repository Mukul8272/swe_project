// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const courseRoutes = require("./routes/courses");
const assessmentRoutes = require("./routes/assessments");
const discussionRoutes = require("./routes/discussions");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

// Protect routes below with auth middleware
app.use("/api/courses", authMiddleware, courseRoutes);
app.use("/api/assessments", authMiddleware, assessmentRoutes);
app.use("/api/discussions", authMiddleware, discussionRoutes);

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/elms", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.error(err));
