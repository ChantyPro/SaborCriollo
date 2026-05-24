const { Pool } = require('pg');
const pool = new Pool({
  host: '41dpuu.h.filess.io',
  port: 5432,
  database: 'Restaurante_biggerbeen',
  user: 'Restaurante_biggerbeen',
  password: 'c0f3231c00971bc1472537e368e0adc4b1aadbb0',
});
(async () => {
  try {
    const tables = await pool.query(`
      SELECT table_schema, table_name
      FROM information_schema.tables
      WHERE table_schema NOT IN ('information_schema','pg_catalog')
      ORDER BY table_schema, table_name;
    `);
    console.log('TABLES:');
    tables.rows.forEach(r => console.log(`${r.table_schema}.${r.table_name}`));
    console.log('');
    const cols = await pool.query(`
      SELECT table_schema, table_name, column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_schema NOT IN ('information_schema','pg_catalog')
      ORDER BY table_schema, table_name, ordinal_position;
    `);
    console.log('COLUMNS count:', cols.rowCount);
    console.log(cols.rows.slice(0,20));
  } catch (e) {
    console.error('ERROR', e.message);
  } finally {
    await pool.end();
  }
})();
