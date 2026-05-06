// models/Laboratorio.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');

const Laboratorio = sequelize.define('Laboratorios', {
  CodLab: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  razonSocial: {
    type:      DataTypes.STRING(200),
    allowNull: false,
    validate:  { notEmpty: { msg: 'La razón social es obligatoria' } },
  },
  direccion: {
    type:      DataTypes.STRING(250),
    allowNull: true,
  },
  telefono: {
    type:      DataTypes.STRING(20),
    allowNull: true,
  },
  email: {
    type:      DataTypes.STRING(150),
    allowNull: true,
    validate:  { isEmail: { msg: 'Email inválido' } },
  },
  contacto: {
    type:      DataTypes.STRING(100),
    allowNull: true,
  },
});

module.exports = Laboratorio;