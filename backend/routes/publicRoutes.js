const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');
const audioController = require('../controllers/audioController');
const upload = require('../middleware/uploadMiddleware');
const { apiLimiter } = require('../middleware/securityMiddleware');

// Apply rate limiting to all public endpoints
router.use(apiLimiter);

router.post('/testimony', publicController.submitTestimony);
router.post('/prayer-request', publicController.submitPrayerRequest);

// Audio Upload route
router.post('/upload-audio', upload.single('audio'), audioController.uploadAndTranscribe);

module.exports = router;
