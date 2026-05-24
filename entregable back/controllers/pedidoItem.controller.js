const PedidoItem = require('../models/pedidoItem.model');

const findAll = async (req, res) => {
  try {
    const items = await PedidoItem.findAll();
    res.status(200).json({ ok: true, total: items.length, datos: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener items', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const item = await PedidoItem.findById(req.params.id);
    if (!item) return res.status(404).json({ ok: false, mensaje: 'Item no encontrado' });
    res.status(200).json({ ok: true, datos: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar item', error: error.message });
  }
};

const findByPedido = async (req, res) => {
  try {
    const items = await PedidoItem.findByPedido(req.params.pedidoId);
    res.status(200).json({ ok: true, total: items.length, datos: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener items del pedido', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const item = await PedidoItem.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Item creado', datos: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear item', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const item = await PedidoItem.update({ id: req.params.id, ...req.body });
    if (!item) return res.status(404).json({ ok: false, mensaje: 'Item no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Item actualizado', datos: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar item', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const item = await PedidoItem.remove(req.params.id);
    if (!item) return res.status(404).json({ ok: false, mensaje: 'Item no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Item eliminado', datos: item });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar item', error: error.message });
  }
};

module.exports = { findAll, findById, findByPedido, create, update, remove };
