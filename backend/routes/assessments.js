// backend/routes/assessments.js
const express = require("express");
const router = express.Router();
const Assessment = require("../models/Assessment");

// Add new assessment to a course
router.post("/", async (req, res) => {
  try {
    const assessment = new Assessment(req.body);
    await assessment.save();
    res.status(201).json(assessment);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Get assessments by course
router.get("/course/:courseId", async (req, res) => {
  const assessments = await Assessment.find({ course: req.params.courseId });
  res.json(assessments);
});

module.exports = router;
