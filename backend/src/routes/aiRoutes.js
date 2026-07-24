const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/readme', protect, aiController.generateReadme);
router.post('/commit-message', protect, aiController.generateCommitMessage);
router.post('/pr-description', protect, aiController.generatePRDescription);
router.post('/code-review', protect, aiController.reviewCode);
router.post('/release-notes', protect, aiController.generateReleaseNotes);
router.post('/explain-code', protect, aiController.explainCode);

module.exports = router;
