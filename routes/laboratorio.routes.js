// routes/laboratorio.routes.js
const router     = require('express').Router();
const controller = require('../controllers/laboratorio.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

router.get('/',       verifyToken, controller.listar);
router.get('/:id',    verifyToken, controller.obtener);
router.post('/',      verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.crear);
router.put('/:id',    verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.actualizar);
router.delete('/:id', verifyToken, checkRol('ADMIN'), controller.eliminar);

module.exports = router;