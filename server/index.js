import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { app } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Vapao API server listening on http://localhost:${PORT}`);
});
