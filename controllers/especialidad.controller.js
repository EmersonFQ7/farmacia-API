// controllers/especialidad.controller.js
const Especialidad = require('../models/Especialidad');

const listar     = async (req, res) => {
  try { res.json(await Especialidad.findAll()); }
  catch (e) { res.status(500).json({ message: e.message }); }
};

const obtener    = async (req, res) => {
  try {
    const item = await Especialidad.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Especialidad no encontrada' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const crear      = async (req, res) => {
  try {
    const { descripcionEsp } = req.body;
    if (!descripcionEsp) return res.status(400).json({ message: 'La descripción es obligatoria' });
    const item = await Especialidad.create({ descripcionEsp });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const actualizar = async (req, res) => {
  try {
    const item = await Especialidad.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Especialidad no encontrada' });
    await item.update(req.body);
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const eliminar   = async (req, res) => {
  try {
    const item = await Especialidad.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Especialidad no encontrada' });
    await item.destroy();
    res.json({ message: 'Eliminada correctamente' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };