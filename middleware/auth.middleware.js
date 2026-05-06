// middleware/auth.middleware.js
// Verifica que el token JWT sea válido en cada petición protegida

const jwt     = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

/**
 * verifyToken
 * Lee el header Authorization: Bearer <token>,
 * valida la firma y adjunta el usuario al objeto req.
 */
const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token no proporcionado' });
    }

    const token = authHeader.split(' ')[1];

    // Verificar firma y expiración
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Consultar el usuario en BD para asegurarse de que sigue activo
    const usuario = await Usuario.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
    });

    if (!usuario || !usuario.activo) {
      return res.status(401).json({ message: 'Usuario no autorizado o inactivo' });
    }

    // Adjuntar usuario al request para uso en controllers
    req.usuario = usuario;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expirado, vuelve a iniciar sesión' });
    }
    return res.status(401).json({ message: 'Token inválido' });
  }
};

module.exports = { verifyToken };