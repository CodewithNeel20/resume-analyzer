const mongoose = require('mongoose');

const resumeReportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  atsScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  strengths: [{
    type: String
  }],
  weaknesses: [{
    type: String
  }],
  currentSkills: [{
    type: String
  }],
  missingSkills: [{
    type: String
  }],
  careerRecommendations: [{
    role: String,
    matchPercentage: Number,
    reason: String
  }],
  improvements: [{
    section: String,
    original: String,
    improved: String
  }],
  summary: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ResumeReport', resumeReportSchema);