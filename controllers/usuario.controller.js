// controllers/usuario.controller.js
const bcrypt  = require('bcryptjs');
const Usuario = require('../models/Usuario');

/** GET /api/usuarios  — solo ADMIN */
const listar = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: { exclude: ['password'] },
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar usuarios', error: error.message });
  }
};

/** GET /api/usuarios/:id  — solo ADMIN */
const obtener = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
    });
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuario', error: error.message });
  }
};

/** PUT /api/usuarios/:id  — solo ADMIN */
const actualizar = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });

    const { nombre, email, password, rol, activo } = req.body;
    const datos = { nombre, email, rol, activo };

    // Si cambia la contraseña, re-encriptar
    if (password) {
      datos.password = await bcrypt.hash(password, 10);
    }

    await usuario.update(datos);
    res.json({ message: 'Usuario actualizado', usuario: { id: usuario.id, nombre: usuario.nombre, rol: usuario.rol } });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
  }
};

/** DELETE /api/usuarios/:id  — solo ADMIN (soft delete) */
const eliminar = async (req, res) => {
  try {
    const usuario = await Usuario.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    await usuario.update({ activo: false });
    res.json({ message: 'Usuario desactivado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario', error: error.message });
  }
};

module.exports = { listar, obtener, actualizar, eliminar };