const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query('SELECT * FROM app.sucursales ORDER BY id_sucursal');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM app.sucursales WHERE id_sucursal = $1', [id]);
  return result.rows[0];
};

const create = async ({ nombre, direccion, telefono, disponible }) => {
  const result = await pool.query(
    `INSERT INTO app.sucursales (nombre, direccion, telefono, disponible)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [nombre, direccion || null, telefono || null, disponible ?? true]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, direccion, telefono, disponible }) => {
  const result = await pool.query(
    `UPDATE app.sucursales
     SET nombre = COALESCE($1, nombre),
         direccion = COALESCE($2, direccion),
         telefono = COALESCE($3, telefono),
         disponible = COALESCE($4, disponible)
     WHERE id_sucursal = $5 RETURNING *`,
    [nombre, direccion, telefono, disponible, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.sucursales WHERE id_sucursal = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
