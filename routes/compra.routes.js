// routes/compra.routes.js
const router     = require('express').Router();
const controller = require('../controllers/compra.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

router.get('/',              verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.listar);
router.get('/:id',           verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.obtener);
router.post('/',             verifyToken, checkRol('ADMIN', 'ALMACEN'), controller.crear);
router.put('/:id/anular',    verifyToken, checkRol('ADMIN'), controller.anular);

module.exports = router;