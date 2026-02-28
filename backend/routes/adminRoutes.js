const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/authMiddleware');

router.post('/login', adminController.login);

router.get('/testimonies', auth, adminController.getTestimonies);
router.get('/prayer-requests', auth, adminController.getPrayerRequests);
router.patch('/submissions/:id/status', auth, adminController.updateStatus);

module.exports = router;
