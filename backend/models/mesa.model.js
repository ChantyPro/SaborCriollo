const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT m.*, s.nombre AS sucursal_nombre
     FROM app.mesas m
     LEFT JOIN app.sucursales s ON m.id_sucursal = s.id_sucursal
     ORDER BY m.id_mesa`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT m.*, s.nombre AS sucursal_nombre
     FROM app.mesas m
     LEFT JOIN app.sucursales s ON m.id_sucursal = s.id_sucursal
     WHERE m.id_mesa = $1`,
    [id]
  );
  return result.rows[0];
};

const create = async ({ numero, capacidad, id_sucursal, disponible }) => {
  const result = await pool.query(
    `INSERT INTO app.mesas (numero, capacidad, id_sucursal, disponible)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [numero, capacidad, id_sucursal, disponible ?? true]
  );
  return result.rows[0];
};

const update = async ({ id, numero, capacidad, id_sucursal, disponible }) => {
  const result = await pool.query(
    `UPDATE app.mesas
     SET numero = COALESCE($1, numero),
         capacidad = COALESCE($2, capacidad),
         id_sucursal = COALESCE($3, id_sucursal),
         disponible = COALESCE($4, disponible)
     WHERE id_mesa = $5 RETURNING *`,
    [numero, capacidad, id_sucursal, disponible, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.mesas WHERE id_mesa = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, create, update, remove };
