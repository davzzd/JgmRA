const db = require('../db/db');
// Simulating the Gemini 3 Transcription API call.
// In a real application, you'd use the `@google/genai` library
// e.g. using `genai.models.generateContent({ model: 'gemini-2.5-flash', ... })`
// with audio file attached.

exports.uploadAndTranscribe = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No file uploaded' });
        }

        const audioUrl = `/uploads/${req.file.filename}`;
        const { submissionId } = req.body;

        // Simulate Gemini Call
        const mockTranscribe = () => new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    transcript_ml: "ദൈവം എന്നെ സുഖപ്പെടുത്തി. കുറെ നാളായി ഞാൻ പ്രാർത്ഥിക്കുകയായിരുന്നു.",
                    transcript_en: "God healed me. I have been praying for a long time."
                });
            }, 1500);
        });

        const transcripts = await mockTranscribe();

        // Update DB record if submissionId exists
        if (submissionId) {
            const updateQuery = `
        UPDATE submissions 
        SET audio_url = $1, transcript_ml = $2, transcript_en = $3
        WHERE id = $4
        RETURNING *;
      `;
            const result = await db.query(updateQuery, [
                audioUrl, transcripts.transcript_ml, transcripts.transcript_en, submissionId
            ]);

            return res.json({ success: true, data: result.rows[0] });
        }

        // Otherwise just return the results for the frontend to preview
        return res.json({
            success: true,
            audioUrl: audioUrl,
            ...transcripts
        });

    } catch (err) {
        console.error('Transcription error:', err);
        return res.status(500).json({ success: false, message: 'Transcription processing failed' });
    }
};
