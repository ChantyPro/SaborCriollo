const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query('SELECT * FROM app.estados_pedido ORDER BY id_estado');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM app.estados_pedido WHERE id_estado = $1', [id]);
  return result.rows[0];
};

const create = async ({ nombre, descripcion, activo }) => {
  const result = await pool.query(
    `INSERT INTO app.estados_pedido (nombre, descripcion, activo)
     VALUES ($1, $2, $3) RETURNING *`,
    [nombre, descripcion || null, activo ?? true]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, descripcion, activo }) => {
  const result = await pool.query(
    `UPDATE app.estados_pedido
     SET nombre = COALESCE($1, nombre),
         descripcion = COALESCE($2, descripcion),
         activo = COALESCE($3, activo)
     WHERE id_estado = $4 RETURNING *`,
    [nombre, descripcion, activo, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.estados_pedido WHERE id_estado = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
