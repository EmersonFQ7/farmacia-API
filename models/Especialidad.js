// models/Especialidad.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');

const Especialidad = sequelize.define('Especialidades', {
  CodEspec: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  descripcionEsp: {
    type:      DataTypes.STRING(100),
    allowNull: false,
    validate:  { notEmpty: { msg: 'La descripción es obligatoria' } },
  },
});

module.exports = Especialidad;