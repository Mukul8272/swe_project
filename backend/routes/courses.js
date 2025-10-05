// backend/routes/courses.js
const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// Create a course (Admin or Teacher)
router.post("/", async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find().populate("teacher", "name email");
  res.json(courses);
});

module.exports = router;
