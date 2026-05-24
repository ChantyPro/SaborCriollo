const Pedido = require('../models/pedido.model');

const findAll = async (req, res) => {
  try {
    let pedidos;
    if (req.user.role === 'cliente') {
      pedidos = await Pedido.findByCustomer(req.user.id_usuario);
    } else {
      pedidos = await Pedido.findAll();
    }
    res.status(200).json({ ok: true, total: pedidos.length, datos: pedidos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener pedidos', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado' });
    if (req.user.role === 'cliente' && pedido.id_usuario_cliente !== req.user.id_usuario) {
      return res.status(403).json({ ok: false, mensaje: 'No puedes acceder a este pedido' });
    }
    res.status(200).json({ ok: true, datos: pedido });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar pedido', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = {
      id_usuario_cliente: req.body.id_usuario_cliente || req.user.id_usuario,
      id_sucursal: req.body.id_sucursal,
      id_mesa: req.body.id_mesa,
      total: req.body.total,
      tipo_entrega: req.body.tipo_entrega,
    };
    const pedido = await Pedido.create(data);
    res.status(201).json({ ok: true, mensaje: 'Pedido creado', datos: pedido });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear pedido', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const pedido = await Pedido.update({ id: req.params.id, ...req.body });
    if (!pedido) return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Pedido actualizado', datos: pedido });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar pedido', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const pedido = await Pedido.remove(req.params.id);
    if (!pedido) return res.status(404).json({ ok: false, mensaje: 'Pedido no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Pedido eliminado', datos: pedido });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar pedido', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
