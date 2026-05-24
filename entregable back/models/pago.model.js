const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT p.*, m.nombre AS metodo_nombre
     FROM app.pagos p
     LEFT JOIN app.metodos_pago m ON p.id_metodo_pago = m.id_metodo
     ORDER BY p.id_pago`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT p.*, m.nombre AS metodo_nombre
     FROM app.pagos p
     LEFT JOIN app.metodos_pago m ON p.id_metodo_pago = m.id_metodo
     WHERE p.id_pago = $1`,
    [id]
  );
  return result.rows[0];
};

const findByPedido = async (pedidoId) => {
  const result = await pool.query(
    `SELECT p.*, m.nombre AS metodo_nombre
     FROM app.pagos p
     LEFT JOIN app.metodos_pago m ON p.id_metodo_pago = m.id_metodo
     WHERE p.id_pedido = $1`,
    [pedidoId]
  );
  return result.rows;
};

const create = async ({ id_pedido, id_metodo_pago, monto, referencia }) => {
  const result = await pool.query(
    `INSERT INTO app.pagos (id_pedido, id_metodo_pago, monto, referencia)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [id_pedido, id_metodo_pago, monto, referencia || null]
  );
  return result.rows[0];
};

const update = async ({ id, id_metodo_pago, monto, referencia }) => {
  const result = await pool.query(
    `UPDATE app.pagos
     SET id_metodo_pago = COALESCE($1, id_metodo_pago),
         monto = COALESCE($2, monto),
         referencia = COALESCE($3, referencia)
     WHERE id_pago = $4 RETURNING *`,
    [id_metodo_pago, monto, referencia, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.pagos WHERE id_pago = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, findByPedido, create, update, remove };
