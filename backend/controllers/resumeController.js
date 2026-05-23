const ResumeReport = require('../models/ResumeReport');
const { parseResume } = require('../utils/resumeParser');
const { analyzeResumeWithAI } = require('../utils/aiAnalyzer');
const fs = require('fs').promises;

// Upload and Analyze Resume
exports.uploadAndAnalyze = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a resume file' });
    }

    console.log('📄 File received:', req.file.originalname);
    const filePath = req.file.path;
    
    // Parse resume
    console.log('📖 Parsing resume...');
    const resumeText = await parseResume(filePath);
    
    if (!resumeText || resumeText.trim().length < 50) {
      await fs.unlink(filePath);
      return res.status(400).json({ 
        message: 'Could not extract enough text from resume. Please ensure the file is not corrupted or password-protected.' 
      });
    }

    console.log('✅ Resume parsed successfully. Text length:', resumeText.length);
    console.log('🤖 Sending to AI for analysis...');

    // Analyze with AI
    const analysis = await analyzeResumeWithAI(resumeText);
    if (!analysis) {
  return res.status(500).json({
    success: false,
    message: "AI analysis failed"
  });
}
    
    console.log('✅ AI analysis completed successfully');

    // Save report
    const report = await ResumeReport.create({
      userId: req.user._id,
      fileName: req.file.originalname,
      score: analysis.score,
      atsScore: analysis.atsScore,
      strengths: analysis.strengths,
      weaknesses: analysis.weaknesses,
      currentSkills: analysis.currentSkills,
      missingSkills: analysis.missingSkills,
      careerRecommendations: analysis.careerRecommendations,
      improvements: analysis.improvements,
      summary: analysis.summary
    });

    console.log('✅ Report saved to database');

    // Delete uploaded file
    await fs.unlink(filePath);

    res.json({
      message: 'Resume analyzed successfully',
      report
    });

  } catch (error) {
    console.error('❌ Upload Error:', error);
    console.error('Error details:', error.response?.data || error.message);
    
    // Clean up file if it exists
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (unlinkError) {
        console.error('File cleanup error:', unlinkError);
      }
    }
    
    // Return detailed error to frontend
    let errorMessage = 'Failed to analyze resume';
    
    if (error.message.includes('API key')) {
      errorMessage = 'AI service error: Invalid API key. Please contact administrator.';
    } else if (error.message.includes('quota')) {
      errorMessage = 'AI service quota exceeded. Please try again later.';
    } else if (error.message.includes('parse')) {
      errorMessage = 'Could not read the resume file. Please try a different file.';
    }
    
    res.status(500).json({ 
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};
// Get Dashboard Stats
exports.getDashboard = async (req, res) => {
  try {
    const reports = await ResumeReport.find({ userId: req.user._id });

    const totalUploads = reports.length;
    const averageScore = reports.length > 0
      ? reports.reduce((sum, r) => sum + r.score, 0) / reports.length
      : 0;

    // Get all recommended roles
    const allRoles = reports.flatMap(r => 
      r.careerRecommendations.map(cr => cr.role)
    );
    
    // Count occurrences
    const roleCounts = {};
    allRoles.forEach(role => {
      roleCounts[role] = (roleCounts[role] || 0) + 1;
    });

    // Get top 5 recommended roles
    const recommendedRoles = Object.entries(roleCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([role, count]) => ({ role, count }));

    res.json({
      totalUploads,
      averageScore: Math.round(averageScore),
      recommendedRoles,
      latestReport: reports.length > 0 ? reports[reports.length - 1] : null
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get History
exports.getHistory = async (req, res) => {
  try {
    const reports = await ResumeReport.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ reports });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get Single Report
exports.getReport = async (req, res) => {
  try {
    const report = await ResumeReport.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    res.json({ report });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};