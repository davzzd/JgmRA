const db = require('../db/db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.login = async (req, res) => {
    const { password } = req.body;

    try {
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'jgm456';

        if (password !== ADMIN_PASSWORD) {
            return res.status(401).json({ success: false, message: 'Invalid access code' });
        }

        const token = jwt.sign(
            { id: 1, role: 'admin' },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '1d' }
        );

        return res.json({
            success: true,
            token,
            user: { name: 'Admin', role: 'admin' }
        });

    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ success: false, message: 'Server error during login' });
    }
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
