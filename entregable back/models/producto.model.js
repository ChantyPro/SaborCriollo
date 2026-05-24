const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT p.*, c.nombre AS categoria_nombre
     FROM app.productos_menu p
     LEFT JOIN app.categorias_menu c ON p.id_categoria = c.id_categoria
     ORDER BY p.id_producto`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT p.*, c.nombre AS categoria_nombre
     FROM app.productos_menu p
     LEFT JOIN app.categorias_menu c ON p.id_categoria = c.id_categoria
     WHERE p.id_producto = $1`,
    [id]
  );
  return result.rows[0];
};

const create = async ({ nombre, descripcion, precio, id_categoria, disponible }) => {
  const result = await pool.query(
    `INSERT INTO app.productos_menu (nombre, descripcion, precio, id_categoria, disponible)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [nombre, descripcion || null, precio, id_categoria, disponible ?? true]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, descripcion, precio, id_categoria, disponible }) => {
  const result = await pool.query(
    `UPDATE app.productos_menu
     SET nombre = COALESCE($1, nombre),
         descripcion = COALESCE($2, descripcion),
         precio = COALESCE($3, precio),
         id_categoria = COALESCE($4, id_categoria),
         disponible = COALESCE($5, disponible)
     WHERE id_producto = $6 RETURNING *`,
    [nombre, descripcion, precio, id_categoria, disponible, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.productos_menu WHERE id_producto = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
