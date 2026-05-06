// controllers/medicamento.controller.js
const Medicamento  = require('../models/Medicamento');
const TipoMedic    = require('../models/TipoMedic');
const Especialidad = require('../models/Especialidad');

/** GET /api/medicamentos */
const listar = async (req, res) => {
  try {
    const medicamentos = await Medicamento.findAll({
      where: { activo: true },
      include: [
        { model: TipoMedic,    as: 'tipoMedic',    attributes: ['CodTipoMed', 'descripcion'] },
        { model: Especialidad, as: 'especialidad',  attributes: ['CodEspec', 'descripcionEsp'] },
      ],
    });
    res.json(medicamentos);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar medicamentos', error: error.message });
  }
};

/** GET /api/medicamentos/:id */
const obtener = async (req, res) => {
  try {
    const med = await Medicamento.findOne({
      where: { CodMedicamento: req.params.id, activo: true },
      include: [
        { model: TipoMedic,    as: 'tipoMedic' },
        { model: Especialidad, as: 'especialidad' },
      ],
    });
    if (!med) return res.status(404).json({ message: 'Medicamento no encontrado' });
    res.json(med);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener medicamento', error: error.message });
  }
};

/** POST /api/medicamentos  — ADMIN / ALMACEN */
const crear = async (req, res) => {
  try {
    const {
      descripcionMed, fechaFabricacion, fechaVencimiento,
      Presentacion, stock, precioVentaUni, precioVentaPres,
      Marca, CodTipoMed, CodEspec,
    } = req.body;

    // Validar campos obligatorios
    if (!descripcionMed || !fechaFabricacion || !fechaVencimiento || !Presentacion || !Marca || !CodTipoMed || !CodEspec) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    const med = await Medicamento.create({
      descripcionMed, fechaFabricacion, fechaVencimiento,
      Presentacion, stock: stock || 0,
      precioVentaUni: precioVentaUni || 0,
      precioVentaPres: precioVentaPres || 0,
      Marca, CodTipoMed, CodEspec,
    });

    res.status(201).json({ message: 'Medicamento creado', medicamento: med });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
    }
    res.status(500).json({ message: 'Error al crear medicamento', error: error.message });
  }
};

/** PUT /api/medicamentos/:id  — ADMIN / ALMACEN */
const actualizar = async (req, res) => {
  try {
    const med = await Medicamento.findOne({ where: { CodMedicamento: req.params.id, activo: true } });
    if (!med) return res.status(404).json({ message: 'Medicamento no encontrado' });

    await med.update(req.body);
    res.json({ message: 'Medicamento actualizado', medicamento: med });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar medicamento', error: error.message });
  }
};

/** DELETE /api/medicamentos/:id  — solo ADMIN (soft delete) */
const eliminar = async (req, res) => {
  try {
    const med = await Medicamento.findOne({ where: { CodMedicamento: req.params.id, activo: true } });
    if (!med) return res.status(404).json({ message: 'Medicamento no encontrado' });

    await med.update({ activo: false });
    res.json({ message: 'Medicamento eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar medicamento', error: error.message });
  }
};

module.exports = { listar, obtener, crear, actualizar, eliminar };