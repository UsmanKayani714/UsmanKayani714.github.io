import express from 'express';
import cors from 'cors';
import pg from 'pg';

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Hosted databases close idle connections. Without this handler that would crash the process.
pool.on('error', (err) => console.error('Idle database connection failed:', err.message));

const allowedOrigins = (process.env.FRONTEND_URL ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

export const app = express();
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/messages', async (req, res) => {
  const { rows } = await pool.query('SELECT id, text FROM messages ORDER BY id DESC LIMIT 20');
  res.json(rows);
});

app.post('/messages', async (req, res) => {
  const input = req.body?.text;
  const text = typeof input === 'string' ? input.trim().slice(0, 200) : '';
  if (!text) return res.status(400).json({ error: 'text is required' });

  const { rows } = await pool.query(
    'INSERT INTO messages (text) VALUES ($1) RETURNING id, text',
    [text],
  );
  res.status(201).json(rows[0]);
});
