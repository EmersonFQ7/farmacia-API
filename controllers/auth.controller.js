// controllers/auth.controller.js
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

/**
 * POST /api/auth/registro
 * Registra un nuevo usuario encriptando su contraseña
 */
const registro = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    // Validar campos obligatorios
    if (!nombre || !email || !password) {
      return res.status(400).json({ message: 'Nombre, email y password son obligatorios' });
    }

    // Verificar si el email ya existe
    const existe = await Usuario.findOne({ where: { email } });
    if (existe) {
      return res.status(409).json({ message: 'El email ya está registrado' });
    }

    // Encriptar contraseña (10 salt rounds)
    const hashedPassword = await bcrypt.hash(password, 10);

    const nuevoUsuario = await Usuario.create({
      nombre,
      email,
      password: hashedPassword,
      rol: rol || 'VENDEDOR',
    });

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      usuario: {
        id:     nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email:  nuevoUsuario.email,
        rol:    nuevoUsuario.rol,
      },
    });
  } catch (error) {
    // Errores de validación de Sequelize
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ message: error.errors.map(e => e.message).join(', ') });
    }
    res.status(500).json({ message: 'Error al registrar usuario', error: error.message });
  }
};

/**
 * POST /api/auth/login
 * Valida credenciales y retorna un token JWT
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y password son obligatorios' });
    }

    // Buscar usuario por email
    const usuario = await Usuario.findOne({ where: { email, activo: true } });
    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Comparar contraseña ingresada con el hash en BD
    const passwordValido = await bcrypt.compare(password, usuario.password);
    if (!passwordValido) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Generar token JWT (payload mínimo para no exponer datos sensibles)
    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      message: 'Login exitoso',
      token,
      usuario: {
        id:     usuario.id,
        nombre: usuario.nombre,
        email:  usuario.email,
        rol:    usuario.rol,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
  }
};

/**
 * GET /api/auth/perfil
 * Retorna los datos del usuario autenticado
 */
const perfil = async (req, res) => {
  res.json({ usuario: req.usuario });
};

module.exports = { registro, login, perfil };