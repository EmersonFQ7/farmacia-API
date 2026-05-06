// routes/especialidad.routes.js
const router     = require('express').Router();
const controller = require('../controllers/especialidad.controller');
const { verifyToken } = require('../middleware/auth.middleware');
const { checkRol }    = require('../middleware/roles.middleware');

router.get('/',       verifyToken, controller.listar);
router.get('/:id',    verifyToken, controller.obtener);
router.post('/',      verifyToken, checkRol('ADMIN'), controller.crear);
router.put('/:id',    verifyToken, checkRol('ADMIN'), controller.actualizar);
router.delete('/:id', verifyToken, checkRol('ADMIN'), controller.eliminar);

module.exports = router;