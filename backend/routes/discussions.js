// backend/routes/discussions.js
const express = require("express");
const router = express.Router();
const Discussion = require("../models/Discussion");

// Post a message in course discussion
router.post("/", async (req, res) => {
  try {
    const discussion = new Discussion(req.body);
    await discussion.save();
    res.status(201).json(discussion);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Get messages by course
router.get("/course/:courseId", async (req, res) => {
  const discussions = await Discussion.find({ course: req.params.courseId }).populate("user", "name");
  res.json(discussions);
});

module.exports = router;
