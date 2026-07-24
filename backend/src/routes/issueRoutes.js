const express = require('express');
const router = express.Router();
const issueController = require('../controllers/issueController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', issueController.getIssues);
router.post('/', protect, issueController.createIssue);
router.patch('/:id/status', protect, issueController.toggleIssueStatus);

module.exports = router;
