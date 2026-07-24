const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');

router.get('/tasks', projectController.getTasks);
router.post('/tasks', protect, projectController.createTask);
router.patch('/tasks/:id/status', protect, projectController.updateTaskStatus);

module.exports = router;
