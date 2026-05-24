const MetodoPago = require('../models/metodoPago.model');

const findAll = async (req, res) => {
  try {
    const metodos = await MetodoPago.findAll();
    res.status(200).json({ ok: true, total: metodos.length, datos: metodos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener métodos de pago', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const metodo = await MetodoPago.findById(req.params.id);
    if (!metodo) return res.status(404).json({ ok: false, mensaje: 'Método de pago no encontrado' });
    res.status(200).json({ ok: true, datos: metodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar método de pago', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const metodo = await MetodoPago.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Método de pago creado', datos: metodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear método de pago', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const metodo = await MetodoPago.update({ id: req.params.id, ...req.body });
    if (!metodo) return res.status(404).json({ ok: false, mensaje: 'Método de pago no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Método de pago actualizado', datos: metodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar método de pago', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const metodo = await MetodoPago.remove(req.params.id);
    if (!metodo) return res.status(404).json({ ok: false, mensaje: 'Método de pago no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Método de pago eliminado', datos: metodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar método de pago', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };