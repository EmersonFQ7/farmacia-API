// controllers/compra.controller.js
// Gestiona órdenes de compra y actualiza stock automáticamente

const { sequelize }                       = require('../config/database');
const { OrdenCompra, DetalleOrdenCompra } = require('../models/OrdenCompra');
const Medicamento                         = require('../models/Medicamento');
const Laboratorio                         = require('../models/Laboratorio');

/** GET /api/compras */
const listar = async (req, res) => {
  try {
    const ordenes = await OrdenCompra.findAll({
      include: [
        { model: Laboratorio, as: 'laboratorio', attributes: ['CodLab', 'razonSocial'] },
        {
          model: DetalleOrdenCompra, as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento', attributes: ['CodMedicamento', 'descripcionMed'] }],
        },
      ],
      order: [['NroOrdenC', 'DESC']],
    });
    res.json(ordenes);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar órdenes de compra', error: error.message });
  }
};

/** GET /api/compras/:id */
const obtener = async (req, res) => {
  try {
    const orden = await OrdenCompra.findByPk(req.params.id, {
      include: [
        { model: Laboratorio, as: 'laboratorio' },
        {
          model: DetalleOrdenCompra, as: 'detalles',
          include: [{ model: Medicamento, as: 'medicamento' }],
        },
      ],
    });
    if (!orden) return res.status(404).json({ message: 'Orden no encontrada' });
    res.json(orden);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener orden', error: error.message });
  }
};

/**
 * POST /api/compras
 * Crea una orden de compra con sus detalles y aumenta el stock
 * de cada medicamento recibido.
 *
 * Body esperado:
 * {
 *   CodLab: 1,
 *   detalles: [
 *     { CodMedicamento: 1, cantidad: 50, precio: 2.50 }
 *   ]
 * }
 */
const crear = async (req, res) => {
  // Usar transacción para garantizar consistencia
  const t = await sequelize.transaction();
  try {
    const { CodLab, detalles } = req.body;

    if (!CodLab || !detalles || detalles.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: 'CodLab y al menos un detalle son obligatorios' });
    }

    // Verificar que el laboratorio existe
    const lab = await Laboratorio.findByPk(CodLab, { transaction: t });
    if (!lab) {
      await t.rollback();
      return res.status(404).json({ message: 'Laboratorio no encontrado' });
    }

    // Calcular total de la orden
    let total = 0;
    const detallesConMonto = [];

    for (const det of detalles) {
      const { CodMedicamento, cantidad, precio } = det;

      if (!CodMedicamento || !cantidad || !precio) {
        await t.rollback();
        return res.status(400).json({ message: 'Cada detalle debe tener CodMedicamento, cantidad y precio' });
      }

      // Verificar medicamento
      const med = await Medicamento.findByPk(CodMedicamento, { transaction: t });
      if (!med) {
        await t.rollback();
        return res.status(404).json({ message: `Medicamento ${CodMedicamento} no encontrado` });
      }

      const montoUni = cantidad * precio;
      total += montoUni;

      detallesConMonto.push({
        CodMedicamento,
        descripcion: med.descripcionMed,
        cantidad,
        precio,
        montoUni,
        medicamento: med, // referencia para actualizar stock
      });
    }

    // Crear la orden de compra
    const orden = await OrdenCompra.create(
      { CodLab, total, situacion: 'RECIBIDA' },
      { transaction: t }
    );

    // Crear detalles y actualizar stock
    for (const det of detallesConMonto) {
      await DetalleOrdenCompra.create(
        {
          NroOrdenC:      orden.NroOrdenC,
          CodMedicamento: det.CodMedicamento,
          descripcion:    det.descripcion,
          cantidad:       det.cantidad,
          precio:         det.precio,
          montoUni:       det.montoUni,
        },
        { transaction: t }
      );

      // ✅ Aumentar stock automáticamente
      await det.medicamento.increment('stock', { by: det.cantidad, transaction: t });
    }

    await t.commit();
    res.status(201).json({ message: 'Orden de compra registrada y stock actualizado', NroOrdenC: orden.NroOrdenC, total });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al registrar orden de compra', error: error.message });
  }
};

/** PUT /api/compras/:id/anular  — Anular orden */
const anular = async (req, res) => {
  try {
    const orden = await OrdenCompra.findByPk(req.params.id);
    if (!orden) return res.status(404).json({ message: 'Orden no encontrada' });
    if (orden.situacion === 'ANULADA') return res.status(400).json({ message: 'La orden ya está anulada' });

    await orden.update({ situacion: 'ANULADA' });
    res.json({ message: 'Orden anulada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al anular orden', error: error.message });
  }
};

module.exports = { listar, obtener, crear, anular };