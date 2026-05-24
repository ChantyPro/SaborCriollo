const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT i.*, p.nombre AS producto_nombre
     FROM app.pedido_items i
     LEFT JOIN app.productos_menu p ON i.id_producto = p.id_producto
     ORDER BY i.id_item`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT i.*, p.nombre AS producto_nombre
     FROM app.pedido_items i
     LEFT JOIN app.productos_menu p ON i.id_producto = p.id_producto
     WHERE i.id_item = $1`,
    [id]
  );
  return result.rows[0];
};

const findByPedido = async (pedidoId) => {
  const result = await pool.query(
    `SELECT i.*, p.nombre AS producto_nombre
     FROM app.pedido_items i
     LEFT JOIN app.productos_menu p ON i.id_producto = p.id_producto
     WHERE i.id_pedido = $1`,
    [pedidoId]
  );
  return result.rows;
};

const create = async ({ id_pedido, id_producto, cantidad, precio_unitario }) => {
  const result = await pool.query(
    `INSERT INTO app.pedido_items (id_pedido, id_producto, cantidad, precio_unitario)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [id_pedido, id_producto, cantidad, precio_unitario]
  );
  return result.rows[0];
};

const update = async ({ id, cantidad, precio_unitario }) => {
  const result = await pool.query(
    `UPDATE app.pedido_items
     SET cantidad = COALESCE($1, cantidad),
         precio_unitario = COALESCE($2, precio_unitario)
     WHERE id_item = $3 RETURNING *`,
    [cantidad, precio_unitario, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.pedido_items WHERE id_item = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, findByPedido, create, update, remove };
