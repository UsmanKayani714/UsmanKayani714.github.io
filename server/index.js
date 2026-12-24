import { app, pool } from './app.js';

await pool.query(`
  CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL
  )
`);

const port = process.env.PORT ?? 3000;
app.listen(port, () => console.log(`API listening on port ${port}`));
