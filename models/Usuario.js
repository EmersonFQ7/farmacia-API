// models/Usuario.js
const { DataTypes } = require('sequelize');
const { sequelize }  = require('../config/database');

const Usuario = sequelize.define('Usuarios', {
  id: {
    type:          DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey:    true,
  },
  nombre: {
    type:      DataTypes.STRING(100),
    allowNull: false,
    validate:  { notEmpty: { msg: 'El nombre es obligatorio' } },
  },
  email: {
    type:      DataTypes.STRING(150),
    allowNull: false,
    unique:    { msg: 'El email ya está registrado' },
    validate:  { isEmail: { msg: 'Email inválido' } },
  },
  password: {
    type:      DataTypes.STRING(255),
    allowNull: false,
  },
  rol: {
    type:         DataTypes.ENUM('ADMIN', 'VENDEDOR', 'ALMACEN'),
    allowNull:    false,
    defaultValue: 'VENDEDOR',
  },
  activo: {
    type:         DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

module.exports = Usuario;