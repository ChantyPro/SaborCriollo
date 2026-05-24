const Categoria = require('../models/categoria.model');

const findAll = async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    res.status(200).json({ ok: true, total: categorias.length, datos: categorias });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al obtener categorías', error: error.message });
  }
};

const findById = async (req, res) => {
  try {
    const categoria = await Categoria.findById(req.params.id);
    if (!categoria) return res.status(404).json({ ok: false, mensaje: 'Categoría no encontrada' });
    res.status(200).json({ ok: true, datos: categoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al buscar categoría', error: error.message });
  }
};

const create = async (req, res) => {
  try {
    const categoria = await Categoria.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Categoría creada', datos: categoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al crear categoría', error: error.message });
  }
};

const update = async (req, res) => {
  try {
    const categoria = await Categoria.update({ id: req.params.id, ...req.body });
    if (!categoria) return res.status(404).json({ ok: false, mensaje: 'Categoría no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Categoría actualizada', datos: categoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar categoría', error: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const categoria = await Categoria.remove(req.params.id);
    if (!categoria) return res.status(404).json({ ok: false, mensaje: 'Categoría no encontrada' });
    res.status(200).json({ ok: true, mensaje: 'Categoría eliminada', datos: categoria });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar categoría', error: error.message });
  }
};

module.exports = { findAll, findById, create, update, remove };
