const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query('SELECT * FROM app.domicilios ORDER BY id_domicilio');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM app.domicilios WHERE id_domicilio = $1', [id]);
  return result.rows[0];
};

const create = async ({ id_pedido, direccion, telefono, estado }) => {
  const result = await pool.query(
    `INSERT INTO app.domicilios (id_pedido, direccion, telefono, estado)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [id_pedido, direccion, telefono, estado || 'pendiente']
  );
  return result.rows[0];
};

const update = async ({ id, direccion, telefono, estado }) => {
  const result = await pool.query(
    `UPDATE app.domicilios
     SET direccion = COALESCE($1, direccion),
         telefono = COALESCE($2, telefono),
         estado = COALESCE($3, estado)
     WHERE id_domicilio = $4 RETURNING *`,
    [direccion, telefono, estado, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.domicilios WHERE id_domicilio = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
