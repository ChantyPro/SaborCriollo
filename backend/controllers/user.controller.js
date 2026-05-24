const bcrypt = require('bcryptjs');
const User = require('../models/user.model');

const findAll = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ ok: true, total: users.length, datos: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener usuarios', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
    res.status(200).json({ ok: true, datos: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar usuario', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    const password_hash = password ? await bcrypt.hash(password, 10) : undefined;
    const user = await User.update({ id: req.params.id, ...rest, password_hash });
    if (!user) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Usuario actualizado', datos: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar usuario', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const user = await User.remove(req.params.id);
    if (!user) return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Usuario eliminado', datos: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar usuario', error: error.message });
  }
};

module.exports = { findAll, findById, update, remove };
