const db = require('../db/db');

exports.submitTestimony = async (req, res) => {
    try {
        const {
            name, phone, address, category, is_anonymous,
            pastor_reference_date, pastor_reference_service,
            original_text
        } = req.body;

        const query = `
      INSERT INTO submissions (
        type, category, name, phone, address, is_anonymous, 
        pastor_reference_date, pastor_reference_service, original_text
      ) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
      RETURNING id;
    `;

        const values = [
            'testimony', category, name, phone, address, is_anonymous,
            pastor_reference_date || null, pastor_reference_service || null, original_text || null
        ];

        const result = await db.query(query, values);

        res.status(201).json({
            success: true,
            message: 'Testimony submitted successfully',
            id: result.rows[0].id
        });
    } catch (error) {
        console.error('Error submitting testimony:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

exports.submitPrayerRequest = async (req, res) => {
    try {
        const {
            name, category, urgency, original_text, is_anonymous
        } = req.body;

        const query = `
      INSERT INTO submissions (
        type, category, urgency, name, original_text, is_anonymous
      ) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING id;
    `;

        const values = [
            'prayer', category, urgency || 'normal', name, original_text || null, is_anonymous
        ];

        const result = await db.query(query, values);

        res.status(201).json({
            success: true,
            message: 'Prayer request submitted successfully',
            id: result.rows[0].id
        });
    } catch (error) {
        console.error('Error submitting prayer request:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
