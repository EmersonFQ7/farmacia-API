// routes/auth.routes.js
const router     = require('express').Router();
const controller = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/registro', controller.registro);   // Público
router.post('/login',    controller.login);      // Público
router.get('/perfil',    verifyToken, controller.perfil); // Protegido

module.exports = router;