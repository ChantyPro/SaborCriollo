const Mesa = require('../models/mesa.model');

const findAll = async (req, res) => {
  try {
    const mesas = await Mesa.findAll();
    res.status(200).json({ ok: true, total: mesas.length, datos: mesas });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener mesas', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const mesa = await Mesa.findById(req.params.id);
    if (!mesa) return res.status(404).json({ ok: false, mensaje: 'Mesa no encontrada' });
    res.status(200).json({ ok: true, datos: mesa });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar mesa', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const mesa = await Mesa.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Mesa creada', datos: mesa });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear mesa', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const mesa = await Mesa.update({ id: req.params.id, ...req.body });
    if (!mesa) return res.status(404).json({ ok: false, mensaje: 'Mesa no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Mesa actualizada', datos: mesa });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar mesa', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const mesa = await Mesa.remove(req.params.id);
    if (!mesa) return res.status(404).json({ ok: false, mensaje: 'Mesa no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Mesa eliminada', datos: mesa });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar mesa', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
