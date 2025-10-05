// backend/models/Assessment.js
const mongoose = require("mongoose");

const AssessmentSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  title: { type: String, required: true },
  description: String,
  date: Date,
  questions: [{ questionText: String, options: [String], answer: String }],
});

module.exports = mongoose.model("Assessment", AssessmentSchema);
