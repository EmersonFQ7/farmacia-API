// middleware/roles.middleware.js
// Valida que el usuario autenticado tenga el/los rol(es) requerido(s)

/**
 * checkRol(...roles)
 * Uso:  router.delete('/...', verifyToken, checkRol('ADMIN'), controller)
 *       router.post('/...',   verifyToken, checkRol('ADMIN','ALMACEN'), controller)
 *
 * Debe ejecutarse DESPUÉS de verifyToken (que adjunta req.usuario).
 */
const checkRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ message: 'No autenticado' });
    }

    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        message: `Acceso denegado. Se requiere uno de estos roles: ${rolesPermitidos.join(', ')}`,
      });
    }

    next();
  };
};

module.exports = { checkRol };