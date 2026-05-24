const EstadoPedido = require('../models/estado_pedido.model');

const findAll = async (req, res) => {
  try {
    const estados = await EstadoPedido.findAll();
    res.status(200).json({ ok: true, total: estados.length, datos: estados });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener estados', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const estado = await EstadoPedido.findById(req.params.id);
    if (!estado) return res.status(404).json({ ok: false, mensaje: 'Estado no encontrado' });
    res.status(200).json({ ok: true, datos: estado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar estado', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const estado = await EstadoPedido.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Estado creado', datos: estado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear estado', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const estado = await EstadoPedido.update({ id: req.params.id, ...req.body });
    if (!estado) return res.status(404).json({ ok: false, mensaje: 'Estado no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Estado actualizado', datos: estado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar estado', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const estado = await EstadoPedido.remove(req.params.id);
    if (!estado) return res.status(404).json({ ok: false, mensaje: 'Estado no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Estado eliminado', datos: estado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar estado', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };