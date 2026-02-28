const db = require('../db/db');
const jwt = require('jsonwebtoken');

// Placeholder login (Will use real pass hash later)
exports.login = async (req, res) => {
    const { email, password } = req.body;
    if (email === 'admin@church.org' && password === 'admin123') {
        const token = jwt.sign({ id: 1, role: 'admin' }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1d' });
        return res.json({ success: true, token });
    }
    res.status(401).json({ success: false, message: 'Invalid credentials' });
};

// Separated endpoint for testimonies
exports.getTestimonies = async (req, res) => {
    try {
        const query = `SELECT * FROM submissions WHERE type = 'testimony' ORDER BY created_at DESC;`;
        const result = await db.query(query);
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// Separated endpoint for prayer requests
exports.getPrayerRequests = async (req, res) => {
    try {
        const query = `SELECT * FROM submissions WHERE type = 'prayer' ORDER BY created_at DESC;`;
        const result = await db.query(query);
        res.json({ success: true, data: result.rows });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const query = `UPDATE submissions SET status = $1 WHERE id = $2 RETURNING *;`;
        const result = await db.query(query, [status, id]);

        res.json({ success: true, data: result.rows[0] });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
