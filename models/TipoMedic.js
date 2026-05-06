// models/TipoMedic.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');

const TipoMedic = sequelize.define('TipoMedics', {
  CodTipoMed: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  descripcion: {
    type:      DataTypes.STRING(100),
    allowNull: false,
    validate:  { notEmpty: { msg: 'La descripción es obligatoria' } },
  },
});

module.exports = TipoMedic;