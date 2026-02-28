const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

// Rate limiting (5 per 10 mins per IP as requested)
exports.apiLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 5,
    message: { success: false, message: 'Too many requests from this IP, please try again after 10 minutes' }
});

exports.securityHeaders = helmet();
