const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query('SELECT * FROM app.categorias_menu ORDER BY id_categoria');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM app.categorias_menu WHERE id_categoria = $1', [id]);
  return result.rows[0];
};

const create = async ({ nombre, descripcion, imagen_url, activa }) => {
  const result = await pool.query(
    `INSERT INTO app.categorias_menu (nombre, descripcion, imagen_url, activa)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [nombre, descripcion || null, imagen_url || null, activa ?? true]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, descripcion, imagen_url, activa }) => {
  const result = await pool.query(
    `UPDATE app.categorias_menu
     SET nombre = COALESCE($1, nombre),
         descripcion = COALESCE($2, descripcion),
         imagen_url = COALESCE($3, imagen_url),
         activa = COALESCE($4, activa)
     WHERE id_categoria = $5 RETURNING *`,
    [nombre, descripcion, imagen_url, activa, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.categorias_menu WHERE id_categoria = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
