// models/OrdenCompra.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');
const Laboratorio  = require('./Laboratorio');
const Medicamento  = require('./Medicamento');

// ── Orden de Compra ───────────────────────────────────────────
const OrdenCompra = sequelize.define('OrdenCompras', {
  NroOrdenC: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  fechaEmision: {
    type:         DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  situacion: {
    type:         DataTypes.ENUM('PENDIENTE', 'RECIBIDA', 'ANULADA'),
    defaultValue: 'PENDIENTE',
  },
  total: {
    type:         DataTypes.DECIMAL(12, 2),
    defaultValue: 0.00,
  },
  CodLab: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
});

// ── Detalle de Orden de Compra ────────────────────────────────
const DetalleOrdenCompra = sequelize.define('DetalleOrdenCompras', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  NroOrdenC: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  CodMedicamento: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  descripcion: {
    type:      DataTypes.STRING(200),
    allowNull: true,
  },
  cantidad: {
    type:      DataTypes.INTEGER,
    allowNull: false,
    validate:  { min: { args: [1], msg: 'La cantidad debe ser al menos 1' } },
  },
  precio: {
    type:         DataTypes.DECIMAL(10, 2),
    allowNull:    false,
    defaultValue: 0.00,
  },
  montoUni: {
    type:         DataTypes.DECIMAL(10, 2),
    allowNull:    false,
    defaultValue: 0.00,
  },
});

// ── Asociaciones ──────────────────────────────────────────────
OrdenCompra.belongsTo(Laboratorio, { foreignKey: 'CodLab', as: 'laboratorio' });
OrdenCompra.hasMany(DetalleOrdenCompra, { foreignKey: 'NroOrdenC', as: 'detalles' });
DetalleOrdenCompra.belongsTo(OrdenCompra, { foreignKey: 'NroOrdenC', as: 'orden' });
DetalleOrdenCompra.belongsTo(Medicamento, { foreignKey: 'CodMedicamento', as: 'medicamento' });

module.exports = { OrdenCompra, DetalleOrdenCompra };