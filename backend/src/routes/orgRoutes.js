const express = require('express');
const router = express.Router();
const orgController = require('../controllers/orgController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', orgController.getOrganizations);
router.post('/', protect, orgController.createOrganization);

module.exports = router;
