-- ============================================================
-- SCRIPT COMPLETO BASE DE DATOS - FARMACIA API
-- Compatible con XAMPP / phpMyAdmin / MySQL 5.7+
-- ============================================================

-- Crear y seleccionar la base de datos
CREATE DATABASE IF NOT EXISTS farmacia_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE farmacia_db;

-- ============================================================
-- TABLA: Usuarios
-- ============================================================
CREATE TABLE IF NOT EXISTS Usuarios (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password      VARCHAR(255) NOT NULL,
  rol           ENUM('ADMIN','VENDEDOR','ALMACEN') NOT NULL DEFAULT 'VENDEDOR',
  activo        TINYINT(1) NOT NULL DEFAULT 1,
  createdAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: TipoMedic (catálogo de tipos de medicamento)
-- ============================================================
CREATE TABLE IF NOT EXISTS TipoMedics (
  CodTipoMed    INT AUTO_INCREMENT PRIMARY KEY,
  descripcion   VARCHAR(100) NOT NULL,
  createdAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: Especialidad
-- ============================================================
CREATE TABLE IF NOT EXISTS Especialidades (
  CodEspec        INT AUTO_INCREMENT PRIMARY KEY,
  descripcionEsp  VARCHAR(100) NOT NULL,
  createdAt       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: Medicamento
-- ============================================================
CREATE TABLE IF NOT EXISTS Medicamentos (
  CodMedicamento    INT AUTO_INCREMENT PRIMARY KEY,
  descripcionMed    VARCHAR(200) NOT NULL,
  fechaFabricacion  DATE NOT NULL,
  fechaVencimiento  DATE NOT NULL,
  Presentacion      VARCHAR(100) NOT NULL,
  stock             INT NOT NULL DEFAULT 0,
  precioVentaUni    DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  precioVentaPres   DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  Marca             VARCHAR(100) NOT NULL,
  CodTipoMed        INT NOT NULL,
  CodEspec          INT NOT NULL,
  activo            TINYINT(1) NOT NULL DEFAULT 1,
  createdAt         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_med_tipo  FOREIGN KEY (CodTipoMed) REFERENCES TipoMedics(CodTipoMed),
  CONSTRAINT fk_med_espec FOREIGN KEY (CodEspec)   REFERENCES Especialidades(CodEspec)
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: Laboratorio
-- ============================================================
CREATE TABLE IF NOT EXISTS Laboratorios (
  CodLab      INT AUTO_INCREMENT PRIMARY KEY,
  razonSocial VARCHAR(200) NOT NULL,
  direccion   VARCHAR(250),
  telefono    VARCHAR(20),
  email       VARCHAR(150),
  contacto    VARCHAR(100),
  createdAt   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: OrdenCompra
-- ============================================================
CREATE TABLE IF NOT EXISTS OrdenCompras (
  NroOrdenC     INT AUTO_INCREMENT PRIMARY KEY,
  fechaEmision  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  situacion     ENUM('PENDIENTE','RECIBIDA','ANULADA') NOT NULL DEFAULT 'PENDIENTE',
  total         DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  CodLab        INT NOT NULL,
  createdAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_oc_lab FOREIGN KEY (CodLab) REFERENCES Laboratorios(CodLab)
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: DetalleOrdenCompra
-- ============================================================
CREATE TABLE IF NOT EXISTS DetalleOrdenCompras (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  NroOrdenC       INT NOT NULL,
  CodMedicamento  INT NOT NULL,
  descripcion     VARCHAR(200),
  cantidad        INT NOT NULL DEFAULT 1,
  precio          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  montoUni        DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  createdAt       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_doc_orden FOREIGN KEY (NroOrdenC)      REFERENCES OrdenCompras(NroOrdenC),
  CONSTRAINT fk_doc_med   FOREIGN KEY (CodMedicamento) REFERENCES Medicamentos(CodMedicamento)
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: OrdenVenta
-- ============================================================
CREATE TABLE IF NOT EXISTS OrdenVentas (
  NroOrdenVta   INT AUTO_INCREMENT PRIMARY KEY,
  fechaEmision  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  motivo        VARCHAR(250),
  situacion     ENUM('PENDIENTE','DESPACHADA','ANULADA') NOT NULL DEFAULT 'PENDIENTE',
  createdAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABLA: DetalleOrdenVenta
-- ============================================================
CREATE TABLE IF NOT EXISTS DetalleOrdenVentas (
  id                INT AUTO_INCREMENT PRIMARY KEY,
  NroOrdenVta       INT NOT NULL,
  CodMedicamento    INT NOT NULL,
  descripcionMed    VARCHAR(200),
  cantidadRequerida INT NOT NULL DEFAULT 1,
  createdAt         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_dov_orden FOREIGN KEY (NroOrdenVta)    REFERENCES OrdenVentas(NroOrdenVta),
  CONSTRAINT fk_dov_med   FOREIGN KEY (CodMedicamento) REFERENCES Medicamentos(CodMedicamento)
) ENGINE=InnoDB;

-- ============================================================
-- DATOS SEMILLA (SEED DATA)
-- ============================================================

-- Tipos de medicamento
INSERT INTO TipoMedics (descripcion) VALUES
  ('Analgésico'),
  ('Antibiótico'),
  ('Antiinflamatorio'),
  ('Antihipertensivo'),
  ('Vitamínico');

-- Especialidades
INSERT INTO Especialidades (descripcionEsp) VALUES
  ('Cardiología'),
  ('Pediatría'),
  ('Neurología'),
  ('Traumatología'),
  ('Medicina General');

-- Laboratorios
INSERT INTO Laboratorios (razonSocial, direccion, telefono, email, contacto) VALUES
  ('Lab Farma S.A.', 'Av. Principal 123, Lima', '01-4567890', 'ventas@labfarma.com', 'Dr. García'),
  ('BioMed Perú E.I.R.L.', 'Jr. Salud 456, Lima', '01-9876543', 'info@biomed.pe', 'Lic. Torres');

-- Usuario ADMIN por defecto (password: Admin123!)
-- Hash generado con bcrypt rounds=10
INSERT INTO Usuarios (nombre, email, password, rol) VALUES
  ('Administrador', 'admin@farmacia.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN');

-- Nota: el hash de arriba corresponde a 'password' para demo.
-- Al ejecutar el proyecto, registra tu propio admin usando el endpoint /api/auth/registro

-- ============================================================
-- FIN DEL SCRIPT
-- ============================================================