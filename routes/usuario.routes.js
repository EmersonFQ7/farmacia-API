// routes/usuario.routes.js
const router     = require('express').Router();
const controller = require('../controllers/usuario.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

// Todas las rutas de usuarios son solo para ADMIN
router.get('/',         verifyToken, checkRol('ADMIN'), controller.listar);
router.get('/:id',      verifyToken, checkRol('ADMIN'), controller.obtener);
router.put('/:id',      verifyToken, checkRol('ADMIN'), controller.actualizar);
router.delete('/:id',   verifyToken, checkRol('ADMIN'), controller.eliminar);

module.exports = router;