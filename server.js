// server.js  — Punto de entrada principal
require('dotenv').config();
const express = require('express');
const { connectDB } = require('./config/database');

// ── Rutas ────────────────────────────────────────────────────
const authRoutes         = require('./routes/auth.routes');
const usuarioRoutes      = require('./routes/usuario.routes');
const medicamentoRoutes  = require('./routes/medicamento.routes');
const tipoMedicRoutes    = require('./routes/tipoMedic.routes');
const especialidadRoutes = require('./routes/especialidad.routes');
const laboratorioRoutes  = require('./routes/laboratorio.routes');
const compraRoutes       = require('./routes/compra.routes');
const ventaRoutes        = require('./routes/venta.routes');

const app = express();

// ── Middleware global ─────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS simple (ajustar en producción)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// ── Montaje de rutas ──────────────────────────────────────────
app.use('/api/auth',          authRoutes);
app.use('/api/usuarios',      usuarioRoutes);
app.use('/api/medicamentos',  medicamentoRoutes);
app.use('/api/tipos-medic',   tipoMedicRoutes);
app.use('/api/especialidades',especialidadRoutes);
app.use('/api/laboratorios',  laboratorioRoutes);
app.use('/api/compras',       compraRoutes);
app.use('/api/ventas',        ventaRoutes);

// ── Ruta raíz ─────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🏥 Farmacia API funcionando correctamente', version: '1.0.0' });
});

// ── Manejador global de errores ───────────────────────────────
app.use((err, req, res, next) => {
  console.error('ERROR NO MANEJADO:', err);
  res.status(500).json({ message: 'Error interno del servidor', error: err.message });
});

// ── Iniciar servidor ──────────────────────────────────────────
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`);
  });
});