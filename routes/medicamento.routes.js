// routes/medicamento.routes.js
const router     = require('express').Router();
const controller = require('../controllers/medicamento.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

router.get('/',       verifyToken, controller.listar);                            // Todos los roles
router.get('/:id',    verifyToken, controller.obtener);                           // Todos los roles
router.post('/',      verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.crear);
router.put('/:id',    verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.actualizar);
router.delete('/:id', verifyToken, checkRol('ADMIN'), controller.eliminar);       // Solo ADMIN

module.exports = router;