const express = require('express');
const router = express.Router();
const prController = require('../controllers/prController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', prController.getPullRequests);
router.post('/', protect, prController.createPullRequest);
router.post('/:id/merge', protect, prController.mergePullRequest);
router.post('/:id/ai-review', protect, prController.getAIReview);

module.exports = router;
