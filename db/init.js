const { Pool } = require('pg');
if (!process.env.VERCEL) {
  require('dotenv').config();
}

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 10000,
      ssl: {
        rejectUnauthorized: false, // Required for managed PostgreSQL providers like Neon/Supabase
      },
    })
  : null;

if (pool) {
  pool.on('error', (err) => {
    console.error('Unexpected PostgreSQL pool error:', err.message || err);
  });
}

let initPromise = null;

const initDB = () => {
  if (!pool) return Promise.resolve();
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const client = await pool.connect();

      await client.query(`
        CREATE TABLE IF NOT EXISTS admission_enquiries (
          id SERIAL PRIMARY KEY,
          student_name VARCHAR(255) NOT NULL,
          dob DATE,
          grade VARCHAR(50) NOT NULL,
          parent_name VARCHAR(255) NOT NULL,
          phone VARCHAR(20) NOT NULL,
          email VARCHAR(255),
          message TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Allow streamlined admissions modal submissions without a DOB field
      await client.query(`
        ALTER TABLE admission_enquiries
        ALTER COLUMN dob DROP NOT NULL
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          phone VARCHAR(30),
          email VARCHAR(255) NOT NULL,
          subject VARCHAR(120),
          message TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await client.query(`
        ALTER TABLE contact_messages
        ADD COLUMN IF NOT EXISTS phone VARCHAR(30)
      `);
      await client.query(`
        ALTER TABLE contact_messages
        ADD COLUMN IF NOT EXISTS subject VARCHAR(120)
      `);

      console.log('Database initialized successfully.');
      client.release();
    } catch (error) {
      console.error('Error initializing database:', error.message || error);
      initPromise = null;
    }
  })();

  return initPromise;
};

module.exports = {
  pool,
  initDB,
};
