const express = require('express');
const router = express.Router();
const repoController = require('../controllers/repoController');
const gitController = require('../controllers/gitController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', repoController.getAllRepos);
router.post('/', protect, repoController.createRepo);
router.get('/:id', repoController.getRepoById);
router.get('/:id/files', repoController.getRepoFiles);
router.post('/:id/star', protect, repoController.toggleStarRepo);

// Real Git Commit & Push Endpoints
router.get('/:id/commits', gitController.getRepoCommits);
router.post('/:id/commits', protect, gitController.pushCommit);

module.exports = router;
