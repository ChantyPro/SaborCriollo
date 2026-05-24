const pool = require('../config/db');

const findAll = async () => {
  const result = await pool.query(
    `SELECT u.id_usuario, u.nombre, u.email, u.activo, u.id_rol, r.nombre AS rol_nombre
     FROM app.usuarios u
     LEFT JOIN app.roles r ON u.id_rol = r.id_rol
     ORDER BY u.id_usuario`
  );
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query(
    `SELECT u.id_usuario, u.nombre, u.email, u.activo, u.id_rol, r.nombre AS rol_nombre
     FROM app.usuarios u
     LEFT JOIN app.roles r ON u.id_rol = r.id_rol
     WHERE u.id_usuario = $1`,
    [id]
  );
  return result.rows[0];
};

const findByEmail = async (email) => {
  const result = await pool.query(
    `SELECT u.*, r.nombre AS rol_nombre
     FROM app.usuarios u
     LEFT JOIN app.roles r ON u.id_rol = r.id_rol
     WHERE u.email = $1`,
    [email]
  );
  return result.rows[0];
};

const create = async ({ nombre, email, password_hash, id_rol }) => {
  const result = await pool.query(
    `INSERT INTO app.usuarios (nombre, email, password_hash, id_rol)
     VALUES ($1, $2, $3, COALESCE($4, (SELECT id_rol FROM app.roles WHERE nombre = 'cliente' LIMIT 1)))
     RETURNING id_usuario, nombre, email, activo, id_rol`,
    [nombre, email, password_hash, id_rol]
  );
  return result.rows[0];
};

const update = async ({ id, nombre, email, password_hash, id_rol, activo }) => {
  const result = await pool.query(
    `UPDATE app.usuarios
     SET nombre = COALESCE($1, nombre),
         email = COALESCE($2, email),
         password_hash = COALESCE($3, password_hash),
         id_rol = COALESCE($4, id_rol),
         activo = COALESCE($5, activo)
     WHERE id_usuario = $6 RETURNING id_usuario, nombre, email, activo, id_rol`,
    [nombre, email, password_hash, id_rol, activo, id]
  );
  return result.rows[0];
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM app.usuarios WHERE id_usuario = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = { findAll, findById, findByEmail, create, update, remove };
