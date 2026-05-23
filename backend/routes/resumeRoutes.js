const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', authMiddleware, upload.single('resume'), resumeController.uploadAndAnalyze);
router.get('/dashboard', authMiddleware, resumeController.getDashboard);
router.get('/history', authMiddleware, resumeController.getHistory);
router.get('/report/:id', authMiddleware, resumeController.getReport);

module.exports = router;