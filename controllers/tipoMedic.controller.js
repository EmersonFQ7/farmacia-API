// controllers/tipoMedic.controller.js
const TipoMedic = require('../models/TipoMedic');

const listar   = async (req, res) => {
  try { res.json(await TipoMedic.findAll()); }
  catch (e) { res.status(500).json({ message: e.message }); }
};

const obtener  = async (req, res) => {
  try {
    const item = await TipoMedic.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Tipo no encontrado' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const crear    = async (req, res) => {
  try {
    const { descripcion } = req.body;
    if (!descripcion) return res.status(400).json({ message: 'La descripción es obligatoria' });
    const item = await TipoMedic.create({ descripcion });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const actualizar = async (req, res) => {
  try {
    const item = await TipoMedic.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Tipo no encontrado' });
    await item.update(req.body);
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const eliminar = async (req, res) => {
  try {
    const item = await TipoMedic.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Tipo no encontrado' });
    await item.destroy();
    res.json({ message: 'Eliminado correctamente' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };