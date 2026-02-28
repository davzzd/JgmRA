const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

let pool;

if (process.env.DATABASE_URL) {
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    pool.on('error', (err, client) => {
        console.error('Unexpected error on idle client', err);
        process.exit(-1);
    });
} else {
    console.warn('⚠️ WARNING: DATABASE_URL is not set. DB operations will be MOCKED.');
}

module.exports = {
    query: async (text, params) => {
        if (!pool) {
            console.log('Mock processing query:', text.split(' ')[0]);
            if (text.trim().startsWith('INSERT')) {
                return { rows: [{ id: require('crypto').randomUUID() }] };
            }
            return { rows: [] };
        }
        return pool.query(text, params);
    },
    pool,
};
