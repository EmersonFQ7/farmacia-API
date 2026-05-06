// models/Medicamento.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');
const TipoMedic    = require('./TipoMedic');
const Especialidad = require('./Especialidad');

const Medicamento = sequelize.define('Medicamentos', {
  CodMedicamento: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  descripcionMed: {
    type:      DataTypes.STRING(200),
    allowNull: false,
    validate:  { notEmpty: { msg: 'La descripción es obligatoria' } },
  },
  fechaFabricacion: {
    type:      DataTypes.DATEONLY,
    allowNull: false,
  },
  fechaVencimiento: {
    type:      DataTypes.DATEONLY,
    allowNull: false,
  },
  Presentacion: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  stock: {
    type:         DataTypes.INTEGER,
    allowNull:    false,
    defaultValue: 0,
    validate:     { min: { args: [0], msg: 'El stock no puede ser negativo' } },
  },
  precioVentaUni: {
    type:         DataTypes.DECIMAL(10, 2),
    allowNull:    false,
    defaultValue: 0.00,
  },
  precioVentaPres: {
    type:         DataTypes.DECIMAL(10, 2),
    allowNull:    false,
    defaultValue: 0.00,
  },
  Marca: {
    type:      DataTypes.STRING(100),
    allowNull: false,
  },
  CodTipoMed: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  CodEspec: {
    type:      DataTypes.INTEGER,
    allowNull: false,
  },
  activo: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

// Asociaciones
Medicamento.belongsTo(TipoMedic,    { foreignKey: 'CodTipoMed', as: 'tipoMedic' });
Medicamento.belongsTo(Especialidad, { foreignKey: 'CodEspec',   as: 'especialidad' });

module.exports = Medicamento;