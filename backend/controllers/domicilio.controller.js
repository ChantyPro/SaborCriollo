const Domicilio = require('../models/domicilio.model');

const findAll = async (req, res) => {
  try {
    const domicilios = await Domicilio.findAll();
    res.status(200).json({ ok: true, total: domicilios.length, datos: domicilios });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener domicilios', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const domicilio = await Domicilio.findById(req.params.id);
    if (!domicilio) return res.status(404).json({ ok: false, mensaje: 'Domicilio no encontrado' });
    res.status(200).json({ ok: true, datos: domicilio });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar domicilio', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const domicilio = await Domicilio.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Domicilio creado', datos: domicilio });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear domicilio', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const domicilio = await Domicilio.update({ id: req.params.id, ...req.body });
    if (!domicilio) return res.status(404).json({ ok: false, mensaje: 'Domicilio no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Domicilio actualizado', datos: domicilio });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar domicilio', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const domicilio = await Domicilio.remove(req.params.id);
    if (!domicilio) return res.status(404).json({ ok: false, mensaje: 'Domicilio no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Domicilio eliminado', datos: domicilio });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar domicilio', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };