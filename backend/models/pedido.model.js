const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT p.*, u.nombre AS cliente_nombre, s.nombre AS sucursal_nombre, e.nombre AS estado_nombre
     FROM app.pedidos p
     LEFT JOIN app.usuarios u ON p.id_usuario_cliente = u.id_usuario
     LEFT JOIN app.sucursales s ON p.id_sucursal = s.id_sucursal
     LEFT JOIN app.estados_pedido e ON p.id_estado = e.id_estado
     ORDER BY p.id_pedido`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT p.*, u.nombre AS cliente_nombre, s.nombre AS sucursal_nombre, e.nombre AS estado_nombre
     FROM app.pedidos p
     LEFT JOIN app.usuarios u ON p.id_usuario_cliente = u.id_usuario
     LEFT JOIN app.sucursales s ON p.id_sucursal = s.id_sucursal
     LEFT JOIN app.estados_pedido e ON p.id_estado = e.id_estado
     WHERE p.id_pedido = $1`,
    [id]
  );
  return result.rows[0];
};

const findByCustomer = async (userId) => {
  const result = await pool.query(
    `SELECT p.*, s.nombre AS sucursal_nombre, e.nombre AS estado_nombre
     FROM app.pedidos p
     LEFT JOIN app.sucursales s ON p.id_sucursal = s.id_sucursal
     LEFT JOIN app.estados_pedido e ON p.id_estado = e.id_estado
     WHERE p.id_usuario_cliente = $1
     ORDER BY p.id_pedido`,
    [userId]
  );
  return result.rows;
};

const create = async ({ id_usuario_cliente, id_sucursal, id_mesa, id_estado, total, tipo_entrega }) => {
  const result = await pool.query(
    `INSERT INTO app.pedidos (id_usuario_cliente, id_sucursal, id_mesa, id_estado, total, tipo_entrega)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [id_usuario_cliente, id_sucursal, id_mesa || null, id_estado || 1, total || 0, tipo_entrega || 'local']
  );
  return result.rows[0];
};

const update = async ({ id, id_sucursal, id_mesa, id_estado, total, tipo_entrega }) => {
  const result = await pool.query(
    `UPDATE app.pedidos
     SET id_sucursal = COALESCE($1, id_sucursal),
         id_mesa = COALESCE($2, id_mesa),
         id_estado = COALESCE($3, id_estado),
         total = COALESCE($4, total),
         tipo_entrega = COALESCE($5, tipo_entrega)
     WHERE id_pedido = $6 RETURNING *`,
    [id_sucursal, id_mesa, id_estado, total, tipo_entrega, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.pedidos WHERE id_pedido = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, findByCustomer, create, update, remove };
