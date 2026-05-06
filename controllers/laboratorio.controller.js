// controllers/laboratorio.controller.js
const Laboratorio = require('../models/Laboratorio');

const listar     = async (req, res) => {
  try { res.json(await Laboratorio.findAll()); }
  catch (e) { res.status(500).json({ message: e.message }); }
};

const obtener    = async (req, res) => {
  try {
    const item = await Laboratorio.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Laboratorio no encontrado' });
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const crear      = async (req, res) => {
  try {
    const { razonSocial, direccion, telefono, email, contacto } = req.body;
    if (!razonSocial) return res.status(400).json({ message: 'La razón social es obligatoria' });
    const item = await Laboratorio.create({ razonSocial, direccion, telefono, email, contacto });
    res.status(201).json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const actualizar = async (req, res) => {
  try {
    const item = await Laboratorio.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Laboratorio no encontrado' });
    await item.update(req.body);
    res.json(item);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

const eliminar   = async (req, res) => {
  try {
    const item = await Laboratorio.findByPk(req.params.id);
    if (!item) return res.status(404).json({ message: 'Laboratorio no encontrado' });
    await item.destroy();
    res.json({ message: 'Eliminado correctamente' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };