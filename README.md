# 🏥 FARMACIA API — Guía Completa

## 📁 1. Estructura de Carpetas

```
pharma-api/
├── server.js                    ← Punto de entrada
├── package.json
├── .env                         ← Variables de entorno
├── database.sql                 ← Script MySQL completo
│
├── config/
│   └── database.js              ← Conexión Sequelize + MySQL
│
├── models/
│   ├── Usuario.js
│   ├── TipoMedic.js
│   ├── Especialidad.js
│   ├── Medicamento.js
│   ├── Laboratorio.js
│   ├── OrdenCompra.js           ← Incluye DetalleOrdenCompra
│   └── OrdenVenta.js            ← Incluye DetalleOrdenVenta
│
├── middleware/
│   ├── auth.middleware.js       ← Verifica JWT
│   └── roles.middleware.js      ← Verifica roles
│
├── controllers/
│   ├── auth.controller.js
│   ├── usuario.controller.js
│   ├── medicamento.controller.js
│   ├── tipoMedic.controller.js
│   ├── especialidad.controller.js
│   ├── laboratorio.controller.js
│   ├── compra.controller.js
│   └── venta.controller.js
│
└── routes/
    ├── auth.routes.js
    ├── usuario.routes.js
    ├── medicamento.routes.js
    ├── tipoMedic.routes.js
    ├── especialidad.routes.js
    ├── laboratorio.routes.js
    ├── compra.routes.js
    └── venta.routes.js
```

---

## 🚀 2. Instrucciones para ejecutar

### Paso 1 — Requisitos previos
- Node.js 18+ instalado
- XAMPP con Apache y MySQL corriendo
- phpMyAdmin accesible en http://localhost/phpmyadmin

### Paso 2 — Crear la base de datos
1. Abre phpMyAdmin → http://localhost/phpmyadmin
2. Haz clic en "SQL" en la barra superior
3. Pega el contenido de `database.sql` y ejecútalo
4. Verifica que la BD `farmacia_db` fue creada con todas las tablas

### Paso 3 — Instalar dependencias
```bash
cd pharma-api
npm install
```

### Paso 4 — Configurar variables de entorno
Edita `.env` si tu MySQL tiene contraseña:
```
DB_PASSWORD=tu_contraseña_mysql
JWT_SECRET=cualquier_cadena_larga_y_secreta
```

### Paso 5 — Ejecutar el servidor
```bash
# Modo desarrollo (auto-reinicia con nodemon)
npm run dev

# Modo producción
npm start
```

Deberías ver:
```
✅  MySQL conectado correctamente.
✅  Modelos sincronizados con la BD.
🚀  Servidor corriendo en http://localhost:3000
```

---

## 📌 3. Mapa de rutas y roles

| Método | Endpoint                    | Roles permitidos         |
|--------|-----------------------------|--------------------------|
| POST   | /api/auth/registro          | Público                  |
| POST   | /api/auth/login             | Público                  |
| GET    | /api/auth/perfil            | Autenticado              |
| GET    | /api/usuarios               | ADMIN                    |
| PUT    | /api/usuarios/:id           | ADMIN                    |
| DELETE | /api/usuarios/:id           | ADMIN                    |
| GET    | /api/medicamentos           | Todos autenticados       |
| POST   | /api/medicamentos           | ADMIN, ALMACEN           |
| PUT    | /api/medicamentos/:id       | ADMIN, ALMACEN           |
| DELETE | /api/medicamentos/:id       | ADMIN                    |
| GET    | /api/tipos-medic            | Todos autenticados       |
| POST   | /api/tipos-medic            | ADMIN                    |
| GET    | /api/especialidades         | Todos autenticados       |
| POST   | /api/especialidades         | ADMIN                    |
| GET    | /api/laboratorios           | Todos autenticados       |
| POST   | /api/laboratorios           | ADMIN, ALMACEN           |
| GET    | /api/compras                | ADMIN, ALMACEN           |
| POST   | /api/compras                | ADMIN, ALMACEN           |
| PUT    | /api/compras/:id/anular     | ADMIN                    |
| GET    | /api/ventas                 | ADMIN, VENDEDOR          |
| POST   | /api/ventas                 | ADMIN, VENDEDOR          |
| PUT    | /api/ventas/:id/anular      | ADMIN                    |

---

## 📮 4. Ejemplos de uso en Postman

> **Base URL:** `http://localhost:3000/api`
> **Header para rutas protegidas:**
> `Authorization: Bearer <TOKEN_AQUI>`

---

### 🔐 AUTENTICACIÓN

#### Registrar usuario
```
POST /api/auth/registro
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@farmacia.com",
  "password": "Segura123!",
  "rol": "VENDEDOR"
}
```
**Respuesta 201:**
```json
{
  "message": "Usuario registrado exitosamente",
  "usuario": {
    "id": 2,
    "nombre": "Juan Pérez",
    "email": "juan@farmacia.com",
    "rol": "VENDEDOR"
  }
}
```

---

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@farmacia.com",
  "password": "Segura123!"
}
```
**Respuesta 200:**
```json
{
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": 2,
    "nombre": "Juan Pérez",
    "email": "juan@farmacia.com",
    "rol": "VENDEDOR"
  }
}
```
> 💡 Copia el `token` y úsalo en el header de las siguientes peticiones.

---

### 💊 MEDICAMENTOS

#### Crear medicamento
```
POST /api/medicamentos
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "descripcionMed": "Paracetamol 500mg Tabletas",
  "fechaFabricacion": "2024-01-15",
  "fechaVencimiento": "2026-01-15",
  "Presentacion": "Caja x 100 tabletas",
  "stock": 0,
  "precioVentaUni": 0.30,
  "precioVentaPres": 25.00,
  "Marca": "Genfar",
  "CodTipoMed": 1,
  "CodEspec": 5
}
```

#### Listar medicamentos
```
GET /api/medicamentos
Authorization: Bearer <TOKEN>
```

#### Actualizar medicamento
```
PUT /api/medicamentos/1
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "precioVentaUni": 0.35,
  "stock": 200
}
```

#### Eliminar medicamento (solo ADMIN)
```
DELETE /api/medicamentos/1
Authorization: Bearer <TOKEN>
```

---

### 🏭 LABORATORIOS

#### Crear laboratorio
```
POST /api/laboratorios
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "razonSocial": "Eckerd Perú S.A.C.",
  "direccion": "Av. Javier Prado 2650, San Borja",
  "telefono": "01-6123456",
  "email": "compras@eckerd.pe",
  "contacto": "Lic. Rodríguez"
}
```

---

### 📦 ORDEN DE COMPRA (aumenta stock)

#### Registrar compra
```
POST /api/compras
Authorization: Bearer <TOKEN_ADMIN_O_ALMACEN>
Content-Type: application/json

{
  "CodLab": 1,
  "detalles": [
    {
      "CodMedicamento": 1,
      "cantidad": 500,
      "precio": 0.15
    },
    {
      "CodMedicamento": 2,
      "cantidad": 200,
      "precio": 1.20
    }
  ]
}
```
**Respuesta 201:**
```json
{
  "message": "Orden de compra registrada y stock actualizado",
  "NroOrdenC": 1,
  "total": 315.00
}
```
> ✅ El stock de cada medicamento se incrementa automáticamente.

---

### 🛒 ORDEN DE VENTA (valida y reduce stock)

#### Registrar venta
```
POST /api/ventas
Authorization: Bearer <TOKEN_ADMIN_O_VENDEDOR>
Content-Type: application/json

{
  "motivo": "Venta mostrador cliente externo",
  "detalles": [
    {
      "CodMedicamento": 1,
      "cantidadRequerida": 20
    }
  ]
}
```
**Respuesta 201:**
```json
{
  "message": "Venta registrada y stock actualizado",
  "NroOrdenVta": 1
}
```

#### Error por stock insuficiente (400):
```json
{
  "message": "Stock insuficiente para \"Paracetamol 500mg\". Disponible: 5, requerido: 20"
}
```

---

### ❌ Errores comunes

| Código | Causa                              |
|--------|------------------------------------|
| 400    | Campos faltantes o inválidos       |
| 401    | Token ausente, inválido o expirado |
| 403    | Rol sin permisos para esta ruta    |
| 404    | Recurso no encontrado              |
| 409    | Email ya registrado                |
| 500    | Error interno del servidor         |

---

## 🔒 5. Flujo de seguridad

```
Cliente → [Header: Authorization: Bearer TOKEN]
         ↓
    verifyToken (middleware)
    - Valida firma JWT
    - Verifica usuario activo en BD
    - Adjunta req.usuario
         ↓
    checkRol('ADMIN','VENDEDOR') (middleware)
    - Compara req.usuario.rol con roles permitidos
         ↓
    Controller → Respuesta
```

---

## 📦 6. Dependencias instaladas

| Paquete        | Versión  | Uso                          |
|----------------|----------|------------------------------|
| express        | ^4.18.2  | Framework HTTP               |
| sequelize      | ^6.35.2  | ORM para MySQL               |
| mysql2         | ^3.6.5   | Driver MySQL para Sequelize  |
| jsonwebtoken   | ^9.0.2   | Generación y verificación JWT|
| bcryptjs       | ^2.4.3   | Hash de contraseñas          |
| dotenv         | ^16.3.1  | Variables de entorno         |
| nodemon        | ^3.0.2   | Auto-reinicio en desarrollo  |