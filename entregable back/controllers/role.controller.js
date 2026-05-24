const Role = require('../models/role.model');

const findAll = async (req, res) => {
  try {
    const roles = await Role.findAll();
    res.status(200).json({ ok: true, total: roles.length, datos: roles });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener roles', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ ok: false, mensaje: 'Rol no encontrado' });
    res.status(200).json({ ok: true, datos: role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar rol', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ ok: false, mensaje: 'El nombre del rol es obligatorio' });
    const role = await Role.create({ nombre, descripcion });
    res.status(201).json({ ok: true, mensaje: 'Rol creado', datos: role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear rol', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const role = await Role.update({ id: req.params.id, ...req.body });
    if (!role) return res.status(404).json({ ok: false, mensaje: 'Rol no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Rol actualizado', datos: role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar rol', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const role = await Role.remove(req.params.id);
    if (!role) return res.status(404).json({ ok: false, mensaje: 'Rol no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Rol eliminado', datos: role });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar rol', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
