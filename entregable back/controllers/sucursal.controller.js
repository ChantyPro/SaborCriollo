const Sucursal = require('../models/sucursal.model');

const findAll = async (req, res) => {
  try {
    const sucursales = await Sucursal.findAll();
    res.status(200).json({ ok: true, total: sucursales.length, datos: sucursales });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener sucursales', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const sucursal = await Sucursal.findById(req.params.id);
    if (!sucursal) return res.status(404).json({ ok: false, mensaje: 'Sucursal no encontrada' });
    res.status(200).json({ ok: true, datos: sucursal });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar sucursal', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const sucursal = await Sucursal.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Sucursal creada', datos: sucursal });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear sucursal', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const sucursal = await Sucursal.update({ id: req.params.id, ...req.body });
    if (!sucursal) return res.status(404).json({ ok: false, mensaje: 'Sucursal no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Sucursal actualizada', datos: sucursal });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar sucursal', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const sucursal = await Sucursal.remove(req.params.id);
    if (!sucursal) return res.status(404).json({ ok: false, mensaje: 'Sucursal no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Sucursal eliminada', datos: sucursal });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar sucursal', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
