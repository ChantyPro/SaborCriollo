const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query('SELECT * FROM app.roles ORDER BY id_rol');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM app.roles WHERE id_rol = $1', [id]);
  return result.rows[0];
};

const create = async ({ nombre, descripcion }) => {
  const result = await pool.query(
    'INSERT INTO app.roles (nombre, descripcion) VALUES ($1, $2) RETURNING *',
    [nombre, descripcion || null]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, descripcion }) => {
  const result = await pool.query(
    `UPDATE app.roles
     SET nombre = COALESCE($1, nombre), descripcion = COALESCE($2, descripcion)
     WHERE id_rol = $3 RETURNING *`,
    [nombre, descripcion, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.roles WHERE id_rol = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
