// controllers/venta.controller.js
// Gestiona órdenes de venta, valida stock y lo reduce automáticamente

const { sequelize }                     = require('../config/database');
const { OrdenVenta, DetalleOrdenVenta } = require('../models/OrdenVenta');
const Medicamento                       = require('../models/Medicamento');

/** GET /api/ventas */
const listar = async (req, res) => {
  try {
    const ordenes = await OrdenVenta.findAll({
      include: [{
        model: DetalleOrdenVenta, as: 'detalles',
        include: [{ model: Medicamento, as: 'medicamento', attributes: ['CodMedicamento', 'descripcionMed', 'stock'] }],
      }],
      order: [['NroOrdenVta', 'DESC']],
    });
    res.json(ordenes);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar ventas', error: error.message });
  }
};

/** GET /api/ventas/:id */
const obtener = async (req, res) => {
  try {
    const orden = await OrdenVenta.findByPk(req.params.id, {
      include: [{
        model: DetalleOrdenVenta, as: 'detalles',
        include: [{ model: Medicamento, as: 'medicamento' }],
      }],
    });
    if (!orden) return res.status(404).json({ message: 'Venta no encontrada' });
    res.json(orden);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error: error.message });
  }
};

/**
 * POST /api/ventas
 * Crea la venta, valida stock disponible y lo descuenta.
 *
 * Body esperado:
 * {
 *   motivo: "Venta mostrador",
 *   detalles: [
 *     { CodMedicamento: 1, cantidadRequerida: 5 }
 *   ]
 * }
 */
const crear = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { motivo, detalles } = req.body;

    if (!detalles || detalles.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: 'Debe incluir al menos un detalle de venta' });
    }

    // ── Validar stock ANTES de crear nada ─────────────────────
    const detallesValidados = [];
    for (const det of detalles) {
      const { CodMedicamento, cantidadRequerida } = det;

      if (!CodMedicamento || !cantidadRequerida) {
        await t.rollback();
        return res.status(400).json({ message: 'Cada detalle requiere CodMedicamento y cantidadRequerida' });
      }

      // Bloquear la fila para lectura/escritura segura dentro de la transacción
      const med = await Medicamento.findOne({
        where: { CodMedicamento, activo: true },
        lock: t.LOCK.UPDATE,
        transaction: t,
      });

      if (!med) {
        await t.rollback();
        return res.status(404).json({ message: `Medicamento ${CodMedicamento} no encontrado` });
      }

      // ✅ Validar stock suficiente
      if (med.stock < cantidadRequerida) {
        await t.rollback();
        return res.status(400).json({
          message: `Stock insuficiente para "${med.descripcionMed}". Disponible: ${med.stock}, requerido: ${cantidadRequerida}`,
        });
      }

      detallesValidados.push({ med, cantidadRequerida });
    }

    // ── Crear la orden de venta ───────────────────────────────
    const orden = await OrdenVenta.create(
      { motivo: motivo || null, situacion: 'DESPACHADA' },
      { transaction: t }
    );

    // ── Insertar detalles y reducir stock ─────────────────────
    for (const { med, cantidadRequerida } of detallesValidados) {
      await DetalleOrdenVenta.create(
        {
          NroOrdenVta:       orden.NroOrdenVta,
          CodMedicamento:    med.CodMedicamento,
          descripcionMed:    med.descripcionMed,
          cantidadRequerida,
        },
        { transaction: t }
      );

      // ✅ Disminuir stock automáticamente
      await med.decrement('stock', { by: cantidadRequerida, transaction: t });
    }

    await t.commit();
    res.status(201).json({ message: 'Venta registrada y stock actualizado', NroOrdenVta: orden.NroOrdenVta });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error al registrar venta', error: error.message });
  }
};

/** PUT /api/ventas/:id/anular */
const anular = async (req, res) => {
  try {
    const orden = await OrdenVenta.findByPk(req.params.id);
    if (!orden) return res.status(404).json({ message: 'Venta no encontrada' });
    if (orden.situacion === 'ANULADA') return res.status(400).json({ message: 'La venta ya está anulada' });

    await orden.update({ situacion: 'ANULADA' });
    res.json({ message: 'Venta anulada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al anular venta', error: error.message });
  }
};

module.exports = { listar, obtener, crear, anular };