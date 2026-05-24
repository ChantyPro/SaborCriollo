const Pago = require('../models/pago.model');

const findAll = async (req, res) => {
  try {
    const pagos = await Pago.findAll();
    res.status(200).json({ ok: true, total: pagos.length, datos: pagos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener pagos', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const pago = await Pago.findById(req.params.id);
    if (!pago) return res.status(404).json({ ok: false, mensaje: 'Pago no encontrado' });
    res.status(200).json({ ok: true, datos: pago });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar pago', error: error.message });
  }
};

const findByPedido = async (req, res) => {
  try {
    const pagos = await Pago.findByPedido(req.params.pedidoId);
    res.status(200).json({ ok: true, total: pagos.length, datos: pagos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener pagos del pedido', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const pago = await Pago.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Pago registrado', datos: pago });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al registrar pago', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const pago = await Pago.update({ id: req.params.id, ...req.body });
    if (!pago) return res.status(404).json({ ok: false, mensaje: 'Pago no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Pago actualizado', datos: pago });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar pago', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const pago = await Pago.remove(req.params.id);
    if (!pago) return res.status(404).json({ ok: false, mensaje: 'Pago no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Pago eliminado', datos: pago });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar pago', error: error.message });
  }
};

module.exports = { findAll, findById, findByPedido, create, update, remove };