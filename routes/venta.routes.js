// routes/venta.routes.js
const router     = require('express').Router();
const controller = require('../controllers/venta.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

router.get('/',           verifyToken, checkRol('ADMIN', 'VENDEDOR'), controller.listar);
router.get('/:id',        verifyToken, checkRol('ADMIN', 'VENDEDOR'), controller.obtener);
router.post('/',          verifyToken, checkRol('ADMIN', 'VENDEDOR'), controller.crear);
router.put('/:id/anular', verifyToken, checkRol('ADMIN'), controller.anular);

module.exports = router;