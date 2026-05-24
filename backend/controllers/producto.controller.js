const Producto = require('../models/producto.model');

const findAll = async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.status(200).json({ ok: true, total: productos.length, datos: productos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener productos', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    res.status(200).json({ ok: true, datos: producto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar producto', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Producto creado', datos: producto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear producto', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const producto = await Producto.update({ id: req.params.id, ...req.body });
    if (!producto) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Producto actualizado', datos: producto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar producto', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const producto = await Producto.remove(req.params.id);
    if (!producto) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    res.status(200).json({ ok: true, mensaje: 'Producto eliminado', datos: producto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar producto', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
