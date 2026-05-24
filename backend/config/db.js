const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || '41dpuu.h.filess.io',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'Restaurante_biggerbeen',
  user: process.env.DB_USER || 'Restaurante_biggerbeen',
  password: process.env.DB_PASSWORD || 'c0f3231c00971bc1472537e368e0adc4b1aadbb0',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

pool.on('error', (err) => {
  console.error('PostgreSQL pool error', err);
});

module.exports = pool;
