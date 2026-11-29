-- InverBank · base de datos didáctica
-- Generado por build_inverbank.py

PRAGMA foreign_keys = ON;


PRAGMA foreign_keys = ON;

CREATE TABLE oficinas (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    ciudad TEXT NOT NULL,
    pais TEXT NOT NULL DEFAULT 'España'
);

CREATE TABLE gestoras (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    pais TEXT NOT NULL DEFAULT 'España'
);

CREATE TABLE gestores (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    id_oficina INTEGER NOT NULL REFERENCES oficinas(id),
    puesto TEXT NOT NULL,
    email TEXT UNIQUE
);

CREATE TABLE clientes (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    telefono TEXT,
    fecha_nacimiento TEXT,
    perfil_riesgo TEXT NOT NULL CHECK (perfil_riesgo IN ('conservador','moderado','agresivo')),
    id_oficina INTEGER NOT NULL REFERENCES oficinas(id),
    id_gestor INTEGER REFERENCES gestores(id),
    fecha_alta TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo','inactivo','bloqueado'))
);

CREATE TABLE productos (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    tipo TEXT NOT NULL CHECK (tipo IN ('fondo_indexado','fondo_activo','etf','cripto','metal','cuenta_remunerada')),
    id_gestora INTEGER REFERENCES gestoras(id),
    divisa TEXT NOT NULL DEFAULT 'EUR',
    riesgo INTEGER NOT NULL CHECK (riesgo BETWEEN 1 AND 7),
    comision REAL NOT NULL DEFAULT 0 CHECK (comision >= 0),
    fecha_alta TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'activo' CHECK (estado IN ('activo','suspendido','cerrado'))
);

CREATE TABLE fondos (
    id_producto INTEGER PRIMARY KEY REFERENCES productos(id) ON DELETE CASCADE,
    benchmark TEXT NOT NULL,
    gestion TEXT NOT NULL CHECK (gestion IN ('indexada','activa')),
    renta_variable REAL NOT NULL DEFAULT 0
);

CREATE TABLE etfs (
    id_producto INTEGER PRIMARY KEY REFERENCES productos(id) ON DELETE CASCADE,
    indice TEXT NOT NULL,
    replicacion TEXT NOT NULL CHECK (replicacion IN ('física','sintética'))
);

CREATE TABLE criptos (
    id_producto INTEGER PRIMARY KEY REFERENCES productos(id) ON DELETE CASCADE,
    red TEXT NOT NULL,
    capitalizacion TEXT NOT NULL CHECK (capitalizacion IN ('alta','media','baja'))
);

CREATE TABLE metales (
    id_producto INTEGER PRIMARY KEY REFERENCES productos(id) ON DELETE CASCADE,
    metal TEXT NOT NULL CHECK (metal IN ('oro','plata','platino')),
    unidad TEXT NOT NULL DEFAULT 'onza'
);

CREATE TABLE cuentas_remuneradas (
    id_producto INTEGER PRIMARY KEY REFERENCES productos(id) ON DELETE CASCADE,
    tin REAL NOT NULL,
    plazo_meses INTEGER NOT NULL DEFAULT 12
);

CREATE TABLE cuentas (
    id INTEGER PRIMARY KEY,
    id_cliente INTEGER NOT NULL REFERENCES clientes(id),
    iban TEXT NOT NULL UNIQUE,
    tipo TEXT NOT NULL CHECK (tipo IN ('corriente','ahorro','inversión')),
    saldo REAL NOT NULL DEFAULT 0,
    divisa TEXT NOT NULL DEFAULT 'EUR',
    fecha_apertura TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'activa' CHECK (estado IN ('activa','bloqueada','cerrada'))
);

CREATE TABLE operaciones (
    id INTEGER PRIMARY KEY,
    id_cuenta INTEGER NOT NULL REFERENCES cuentas(id),
    id_producto INTEGER REFERENCES productos(id),
    tipo TEXT NOT NULL CHECK (tipo IN ('compra','venta','suscripción','reembolso','ingreso','retirada','transferencia')),
    cantidad REAL NOT NULL DEFAULT 0,
    precio REAL NOT NULL DEFAULT 0,
    comision REAL NOT NULL DEFAULT 0,
    fecha TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'ejecutada' CHECK (estado IN ('pendiente','ejecutada','cancelada'))
);

CREATE TABLE posiciones (
    id_cuenta INTEGER NOT NULL REFERENCES cuentas(id),
    id_producto INTEGER NOT NULL REFERENCES productos(id),
    cantidad REAL NOT NULL DEFAULT 0,
    precio_medio REAL NOT NULL DEFAULT 0,
    fecha_actualizacion TEXT NOT NULL,
    PRIMARY KEY (id_cuenta, id_producto)
);

CREATE TABLE cotizaciones (
    id_producto INTEGER NOT NULL REFERENCES productos(id),
    fecha TEXT NOT NULL,
    precio REAL NOT NULL,
    moneda TEXT NOT NULL DEFAULT 'EUR',
    PRIMARY KEY (id_producto, fecha)
);

CREATE TABLE watchlist (
    id_cliente INTEGER NOT NULL REFERENCES clientes(id),
    id_producto INTEGER NOT NULL REFERENCES productos(id),
    fecha_alta TEXT NOT NULL,
    notas TEXT,
    PRIMARY KEY (id_cliente, id_producto)
);

CREATE TABLE auditoria (
    id INTEGER PRIMARY KEY,
    tabla TEXT NOT NULL,
    operacion TEXT NOT NULL,
    id_registro INTEGER,
    usuario TEXT NOT NULL,
    fecha TEXT NOT NULL,
    detalle TEXT
);

INSERT INTO oficinas (id, nombre, ciudad, pais) VALUES
  (1, 'Oficina Central', 'Santa Cruz de Tenerife', 'España'),
  (2, 'Oficina La Laguna', 'San Cristóbal de La Laguna', 'España'),
  (3, 'Oficina Madrid', 'Madrid', 'España'),
  (4, 'Oficina Lisboa', 'Lisboa', 'Portugal');
INSERT INTO gestoras (id, nombre, pais) VALUES
  (1, 'Indexa Capital', 'España'),
  (2, 'Vanguard', 'Estados Unidos'),
  (3, 'BlackRock', 'Estados Unidos'),
  (4, 'Fidelity', 'Estados Unidos'),
  (5, 'Bit2Me', 'España');
INSERT INTO gestores (id, nombre, apellidos, id_oficina, puesto, email) VALUES
  (1, 'Elena', 'Suárez', 1, 'Directora de inversiones', 'elena.suarez@inverbank.example'),
  (2, 'Marcos', 'Hernández', 2, 'Gestor de carteras', 'marcos.hernandez@inverbank.example'),
  (3, 'Nuria', 'Vega', 3, 'Asesora financiera', 'nuria.vega@inverbank.example'),
  (4, 'Javier', 'Ramos', 4, 'Gestor internacional', 'javier.ramos@inverbank.example'),
  (5, 'Lucía', 'Méndez', 1, 'Analista de riesgos', 'lucia.mendez@inverbank.example');
INSERT INTO clientes (id, nombre, apellidos, email, telefono, fecha_nacimiento, perfil_riesgo, id_oficina, id_gestor, fecha_alta, estado) VALUES
  (1, 'Ana', 'García Pérez', 'ana.garcia@example.com', '600100001', '1985-03-12', 'moderado', 1, 1, '2023-01-15', 'activo'),
  (2, 'Luis', 'Martín López', 'luis.martin@example.com', '600100002', '1978-07-04', 'conservador', 1, 1, '2023-02-20', 'activo'),
  (3, 'Marta', 'Sánchez Ruiz', 'marta.sanchez@example.com', '600100003', '1992-11-23', 'agresivo', 2, 2, '2023-03-10', 'activo'),
  (4, 'Carlos', 'Romero Díaz', 'carlos.romero@example.com', '600100004', '1969-01-30', 'conservador', 2, 2, '2023-04-05', 'activo'),
  (5, 'Elena', 'Torres Gil', 'elena.torres@example.com', '600100005', '1988-05-18', 'moderado', 3, 3, '2023-06-12', 'activo'),
  (6, 'Pablo', 'Navarro Cruz', 'pablo.navarro@example.com', '600100006', '1995-09-09', 'agresivo', 3, 3, '2024-01-22', 'activo'),
  (7, 'Lucía', 'Domínguez Paz', 'lucia.dominguez@example.com', '600100007', '1983-12-02', 'moderado', 4, 4, '2024-02-14', 'activo'),
  (8, 'Diego', 'Alonso Mesa', 'diego.alonso@example.com', '600100008', '1975-06-25', 'conservador', 1, 5, '2024-03-01', 'activo'),
  (9, 'Sofía', 'Cabrera León', 'sofia.cabrera@example.com', '600100009', '1990-08-16', 'agresivo', 2, 2, '2024-04-18', 'activo'),
  (10, 'Iván', 'Reyes Mora', 'ivan.reyes@example.com', '600100010', '1981-10-07', 'moderado', 3, 3, '2024-05-09', 'inactivo'),
  (11, 'Alba', 'Flores Vidal', 'alba.flores@example.com', '600100011', '1998-02-28', 'agresivo', 4, 4, '2024-09-15', 'activo'),
  (12, 'Hugo', 'Castro Peña', 'hugo.castro@example.com', '600100012', '1972-04-11', 'conservador', 1, 1, '2025-01-10', 'bloqueado');
INSERT INTO productos (id, nombre, tipo, id_gestora, divisa, riesgo, comision, fecha_alta, estado) VALUES
  (1, 'Indexa RV Global', 'fondo_indexado', 1, 'EUR', 5, 0.0035, '2020-01-15', 'activo'),
  (2, 'Indexa RF Europa', 'fondo_indexado', 1, 'EUR', 3, 0.0025, '2020-01-15', 'activo'),
  (3, 'Vanguard Global Stock', 'fondo_indexado', 2, 'USD', 5, 0.0018, '2019-06-01', 'activo'),
  (4, 'Fidelity Global Focus', 'fondo_activo', 4, 'EUR', 6, 0.0175, '2018-03-12', 'activo'),
  (5, 'BlackRock World Health', 'fondo_activo', 3, 'USD', 5, 0.015, '2021-05-20', 'activo'),
  (6, 'iShares Core MSCI World', 'etf', 3, 'EUR', 5, 0.002, '2017-09-08', 'activo'),
  (7, 'Vanguard S&P 500 ETF', 'etf', 2, 'USD', 5, 0.0007, '2016-11-30', 'activo'),
  (8, 'Bitcoin', 'cripto', 5, 'EUR', 7, 0.01, '2015-01-01', 'activo'),
  (9, 'Ethereum', 'cripto', 5, 'EUR', 7, 0.01, '2016-01-01', 'activo'),
  (10, 'Oro físico', 'metal', NULL, 'EUR', 4, 0.005, '2012-01-01', 'activo'),
  (11, 'Plata física', 'metal', NULL, 'EUR', 5, 0.006, '2012-01-01', 'activo'),
  (12, 'Cuenta Remunerada 12M', 'cuenta_remunerada', NULL, 'EUR', 1, 0.0, '2022-01-01', 'activo');
INSERT INTO fondos (id_producto, benchmark, gestion, renta_variable) VALUES
  (1, 'MSCI World', 'indexada', 0.85),
  (2, 'Bloomberg Euro Aggregate', 'indexada', 0.05),
  (3, 'MSCI World', 'indexada', 0.95),
  (4, 'MSCI World', 'activa', 0.9),
  (5, 'MSCI World Health Care', 'activa', 0.95);
INSERT INTO etfs (id_producto, indice, replicacion) VALUES
  (6, 'MSCI World', 'física'),
  (7, 'S&P 500', 'física');
INSERT INTO criptos (id_producto, red, capitalizacion) VALUES
  (8, 'Bitcoin', 'alta'),
  (9, 'Ethereum', 'alta');
INSERT INTO metales (id_producto, metal, unidad) VALUES
  (10, 'oro', 'onza'),
  (11, 'plata', 'onza');
INSERT INTO cuentas_remuneradas (id_producto, tin, plazo_meses) VALUES
  (12, 0.025, 12);
INSERT INTO cuentas (id, id_cliente, iban, tipo, saldo, divisa, fecha_apertura, estado) VALUES
  (1, 1, 'ES91210000000000000001', 'corriente', 12500.0, 'EUR', '2023-01-15', 'activa'),
  (2, 1, 'ES91210000000000000002', 'inversión', 48000.0, 'EUR', '2023-01-20', 'activa'),
  (3, 2, 'ES91210000000000000003', 'ahorro', 30000.0, 'EUR', '2023-02-20', 'activa'),
  (4, 2, 'ES91210000000000000004', 'inversión', 22000.0, 'EUR', '2023-03-01', 'activa'),
  (5, 3, 'ES91210000000000000005', 'corriente', 8000.0, 'EUR', '2023-03-10', 'activa'),
  (6, 3, 'ES91210000000000000006', 'inversión', 65000.0, 'EUR', '2023-03-15', 'activa'),
  (7, 4, 'ES91210000000000000007', 'ahorro', 41000.0, 'EUR', '2023-04-05', 'activa'),
  (8, 5, 'ES91210000000000000008', 'inversión', 35000.0, 'EUR', '2023-06-12', 'activa'),
  (9, 6, 'ES91210000000000000009', 'inversión', 15000.0, 'EUR', '2024-01-22', 'activa'),
  (10, 7, 'ES91210000000000000010', 'corriente', 9500.0, 'EUR', '2024-02-14', 'activa'),
  (11, 8, 'ES91210000000000000011', 'ahorro', 60000.0, 'EUR', '2024-03-01', 'activa'),
  (12, 9, 'ES91210000000000000012', 'inversión', 27000.0, 'EUR', '2024-04-18', 'activa'),
  (13, 11, 'ES91210000000000000013', 'inversión', 18000.0, 'EUR', '2024-09-15', 'activa'),
  (14, 12, 'ES91210000000000000014', 'corriente', 3000.0, 'EUR', '2025-01-10', 'bloqueada');
INSERT INTO operaciones (id, id_cuenta, id_producto, tipo, cantidad, precio, comision, fecha, estado) VALUES
  (1, 2, 1, 'compra', 120.0, 100.5, 4.2, '2024-01-10', 'ejecutada'),
  (2, 2, 1, 'compra', 80.0, 102.3, 2.8, '2024-03-15', 'ejecutada'),
  (3, 2, 3, 'compra', 50.0, 85.0, 2.1, '2024-02-01', 'ejecutada'),
  (4, 2, 8, 'compra', 0.15, 42000.0, 6.3, '2024-04-20', 'ejecutada'),
  (5, 2, 1, 'venta', 20.0, 108.1, 1.2, '2024-09-10', 'ejecutada'),
  (6, 4, 2, 'suscripción', 200.0, 52.4, 3.6, '2024-01-25', 'ejecutada'),
  (7, 4, 4, 'suscripción', 100.0, 78.6, 7.8, '2024-02-10', 'ejecutada'),
  (8, 4, 10, 'compra', 2.0, 1850.0, 9.25, '2024-03-05', 'ejecutada'),
  (9, 6, 6, 'compra', 200.0, 92.3, 4.0, '2024-01-15', 'ejecutada'),
  (10, 6, 7, 'compra', 100.0, 410.0, 5.0, '2024-02-20', 'ejecutada'),
  (11, 6, 9, 'compra', 2.5, 2800.0, 7.0, '2024-03-12', 'ejecutada'),
  (12, 6, 6, 'compra', 50.0, 96.1, 1.5, '2024-08-05', 'ejecutada'),
  (13, 8, 3, 'compra', 75.0, 88.2, 3.1, '2024-01-30', 'ejecutada'),
  (14, 8, 5, 'compra', 60.0, 62.4, 3.5, '2024-04-10', 'ejecutada'),
  (15, 8, 11, 'compra', 10.0, 28.5, 1.8, '2024-05-15', 'ejecutada'),
  (16, 9, 8, 'compra', 0.05, 45000.0, 2.25, '2024-06-01', 'ejecutada'),
  (17, 9, 9, 'compra', 0.8, 3100.0, 2.48, '2024-07-01', 'ejecutada'),
  (18, 9, 8, 'venta', 0.02, 52000.0, 1.04, '2024-11-20', 'ejecutada'),
  (19, 11, 2, 'suscripción', 300.0, 51.8, 5.4, '2024-03-10', 'ejecutada'),
  (20, 11, 12, 'suscripción', 10000.0, 1.0, 0.0, '2024-03-15', 'ejecutada'),
  (21, 12, 4, 'suscripción', 120.0, 80.1, 9.6, '2024-05-01', 'ejecutada'),
  (22, 12, 8, 'compra', 0.08, 47000.0, 3.76, '2024-06-15', 'ejecutada'),
  (23, 13, 6, 'compra', 90.0, 94.5, 1.8, '2024-10-01', 'ejecutada'),
  (24, 13, 1, 'compra', 40.0, 109.2, 1.4, '2024-10-15', 'ejecutada'),
  (25, 1, NULL, 'ingreso', 0.0, 1200.0, 0.0, '2024-01-05', 'ejecutada'),
  (26, 3, NULL, 'ingreso', 0.0, 2000.0, 0.0, '2024-02-05', 'ejecutada'),
  (27, 5, NULL, 'ingreso', 0.0, 1500.0, 0.0, '2024-03-05', 'ejecutada'),
  (28, 7, NULL, 'ingreso', 0.0, 800.0, 0.0, '2024-04-05', 'ejecutada'),
  (29, 10, NULL, 'ingreso', 0.0, 500.0, 0.0, '2024-05-05', 'ejecutada'),
  (30, 14, NULL, 'retirada', 0.0, 1000.0, 0.0, '2024-06-05', 'cancelada'),
  (31, 2, 1, 'compra', 30.0, 112.0, 1.1, '2025-01-10', 'pendiente'),
  (32, 6, 7, 'venta', 20.0, 435.0, 2.0, '2025-02-10', 'ejecutada'),
  (33, 8, 3, 'compra', 25.0, 92.4, 0.9, '2025-02-15', 'ejecutada'),
  (34, 12, 9, 'compra', 0.3, 3400.0, 1.02, '2025-03-01', 'ejecutada'),
  (35, 13, 6, 'compra', 10.0, 99.8, 0.6, '2025-03-15', 'ejecutada');
INSERT INTO posiciones (id_cuenta, id_producto, cantidad, precio_medio, fecha_actualizacion) VALUES
  (2, 1, 180.0, 101.03, '2025-03-31'),
  (2, 3, 50.0, 85.0, '2025-03-31'),
  (2, 8, 0.15, 42000.0, '2025-03-31'),
  (4, 2, 200.0, 52.4, '2025-03-31'),
  (4, 4, 100.0, 78.6, '2025-03-31'),
  (4, 10, 2.0, 1850.0, '2025-03-31'),
  (6, 6, 250.0, 93.06, '2025-03-31'),
  (6, 7, 80.0, 410.0, '2025-03-31'),
  (6, 9, 2.5, 2800.0, '2025-03-31'),
  (8, 3, 100.0, 89.25, '2025-03-31'),
  (8, 5, 60.0, 62.4, '2025-03-31'),
  (8, 11, 10.0, 28.5, '2025-03-31'),
  (9, 8, 0.03, 45000.0, '2025-03-31'),
  (9, 9, 0.8, 3100.0, '2025-03-31'),
  (11, 2, 300.0, 51.8, '2025-03-31'),
  (11, 12, 10000.0, 1.0, '2025-03-31'),
  (12, 4, 120.0, 80.1, '2025-03-31'),
  (12, 8, 0.08, 47000.0, '2025-03-31'),
  (13, 6, 100.0, 94.98, '2025-03-31'),
  (13, 1, 40.0, 109.2, '2025-03-31');
INSERT INTO cotizaciones (id_producto, fecha, precio, moneda) VALUES
  (1, '2025-01-31', 111.2, 'EUR'),
  (1, '2025-02-28', 112.5, 'EUR'),
  (1, '2025-03-31', 113.8, 'EUR'),
  (2, '2025-03-31', 53.1, 'EUR'),
  (3, '2025-03-31', 93.4, 'USD'),
  (4, '2025-03-31', 82.2, 'EUR'),
  (5, '2025-03-31', 64.8, 'USD'),
  (6, '2025-01-31', 97.1, 'EUR'),
  (6, '2025-02-28', 98.4, 'EUR'),
  (6, '2025-03-31', 100.2, 'EUR'),
  (7, '2025-03-31', 438.0, 'USD'),
  (8, '2025-01-31', 48500.0, 'EUR'),
  (8, '2025-02-28', 47200.0, 'EUR'),
  (8, '2025-03-31', 49800.0, 'EUR'),
  (9, '2025-03-31', 3450.0, 'EUR'),
  (10, '2025-03-31', 1920.0, 'EUR'),
  (11, '2025-03-31', 29.8, 'EUR'),
  (12, '2025-03-31', 1.0, 'EUR');
INSERT INTO watchlist (id_cliente, id_producto, fecha_alta, notas) VALUES
  (1, 6, '2024-06-01', 'Seguimiento del ETF global'),
  (1, 8, '2024-07-15', 'Posible entrada escalonada'),
  (3, 9, '2024-08-01', 'Alta volatilidad'),
  (4, 10, '2024-09-01', 'Cobertura en oro'),
  (5, 4, '2024-10-01', 'Fondo de gestión activa'),
  (6, 8, '2024-11-01', 'Cripto'),
  (7, 2, '2025-01-05', 'Renta fija europea'),
  (8, 11, '2025-02-01', 'Plata'),
  (9, 1, '2025-02-15', 'Fondo indexado global'),
  (11, 7, '2025-03-01', 'ETF S&P 500');
INSERT INTO auditoria (id, tabla, operacion, id_registro, usuario, fecha, detalle) VALUES
  (1, 'clientes', 'UPDATE', 10, 'sistema', '2025-01-10 09:00:00', 'Estado cambiado a inactivo'),
  (2, 'cuentas', 'UPDATE', 14, 'sistema', '2025-01-10 09:05:00', 'Cuenta bloqueada por seguridad');
