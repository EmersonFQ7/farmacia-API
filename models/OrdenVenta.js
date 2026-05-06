// models/OrdenVenta.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');
const Medicamento  = require('./Medicamento');

// ── Orden de Venta ────────────────────────────────────────────
const OrdenVenta = sequelize.define('OrdenVentas', {
  NroOrdenVta: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  fechaEmision: {
    type:         DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  motivo: {
    type:      DataTypes.STRING(250),
    allowNull: true,
  },
  situacion: {
    type:         DataTypes.ENUM('PENDIENTE', 'DESPACHADA', 'ANULADA'),
    defaultValue: 'PENDIENTE',
  },
});

// ── Detalle de Orden de Venta ─────────────────────────────────
const DetalleOrdenVenta = sequelize.define('DetalleOrdenVentas', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  NroOrdenVta: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  CodMedicamento: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  descripcionMed: {
    type:      DataTypes.STRING(200),
    allowNull: true,
  },
  cantidadRequerida: {
    type:      DataTypes.INTEGER,
    allowNull: false,
    validate:  { min: { args: [1], msg: 'La cantidad debe ser al menos 1' } },
  },
});

// ── Asociaciones ──────────────────────────────────────────────
OrdenVenta.hasMany(DetalleOrdenVenta,    { foreignKey: 'NroOrdenVta',    as: 'detalles' });
DetalleOrdenVenta.belongsTo(OrdenVenta,  { foreignKey: 'NroOrdenVta',    as: 'orden' });
DetalleOrdenVenta.belongsTo(Medicamento, { foreignKey: 'CodMedicamento', as: 'medicamento' });

module.exports = { OrdenVenta, DetalleOrdenVenta };