#!/usr/bin/env python3
"""Genera la base de datos didáctica InverBank.

Uso:
    python3 docs/assets/db/build_inverbank.py

Produce:
    docs/assets/db/inverbank.sqlite
    docs/assets/db/inverbank.sql
    docs/assets/db/inverbank-postgres.sql
"""
from __future__ import annotations

import sqlite3
from pathlib import Path

HERE = Path(__file__).resolve().parent
DB = HERE / "inverbank.sqlite"
SQL = HERE / "inverbank.sql"
PG = HERE / "inverbank-postgres.sql"

SCHEMA = """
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
"""

OFICINAS = [
    (1, "Oficina Central", "Santa Cruz de Tenerife", "España"),
    (2, "Oficina La Laguna", "San Cristóbal de La Laguna", "España"),
    (3, "Oficina Madrid", "Madrid", "España"),
    (4, "Oficina Lisboa", "Lisboa", "Portugal"),
]

GESTORAS = [
    (1, "Indexa Capital", "España"),
    (2, "Vanguard", "Estados Unidos"),
    (3, "BlackRock", "Estados Unidos"),
    (4, "Fidelity", "Estados Unidos"),
    (5, "Bit2Me", "España"),
]

GESTORES = [
    (1, "Elena", "Suárez", 1, "Directora de inversiones", "elena.suarez@inverbank.example"),
    (2, "Marcos", "Hernández", 2, "Gestor de carteras", "marcos.hernandez@inverbank.example"),
    (3, "Nuria", "Vega", 3, "Asesora financiera", "nuria.vega@inverbank.example"),
    (4, "Javier", "Ramos", 4, "Gestor internacional", "javier.ramos@inverbank.example"),
    (5, "Lucía", "Méndez", 1, "Analista de riesgos", "lucia.mendez@inverbank.example"),
]

CLIENTES = [
    (1, "Ana", "García Pérez", "ana.garcia@example.com", "600100001", "1985-03-12", "moderado", 1, 1, "2023-01-15", "activo"),
    (2, "Luis", "Martín López", "luis.martin@example.com", "600100002", "1978-07-04", "conservador", 1, 1, "2023-02-20", "activo"),
    (3, "Marta", "Sánchez Ruiz", "marta.sanchez@example.com", "600100003", "1992-11-23", "agresivo", 2, 2, "2023-03-10", "activo"),
    (4, "Carlos", "Romero Díaz", "carlos.romero@example.com", "600100004", "1969-01-30", "conservador", 2, 2, "2023-04-05", "activo"),
    (5, "Elena", "Torres Gil", "elena.torres@example.com", "600100005", "1988-05-18", "moderado", 3, 3, "2023-06-12", "activo"),
    (6, "Pablo", "Navarro Cruz", "pablo.navarro@example.com", "600100006", "1995-09-09", "agresivo", 3, 3, "2024-01-22", "activo"),
    (7, "Lucía", "Domínguez Paz", "lucia.dominguez@example.com", "600100007", "1983-12-02", "moderado", 4, 4, "2024-02-14", "activo"),
    (8, "Diego", "Alonso Mesa", "diego.alonso@example.com", "600100008", "1975-06-25", "conservador", 1, 5, "2024-03-01", "activo"),
    (9, "Sofía", "Cabrera León", "sofia.cabrera@example.com", "600100009", "1990-08-16", "agresivo", 2, 2, "2024-04-18", "activo"),
    (10, "Iván", "Reyes Mora", "ivan.reyes@example.com", "600100010", "1981-10-07", "moderado", 3, 3, "2024-05-09", "inactivo"),
    (11, "Alba", "Flores Vidal", "alba.flores@example.com", "600100011", "1998-02-28", "agresivo", 4, 4, "2024-09-15", "activo"),
    (12, "Hugo", "Castro Peña", "hugo.castro@example.com", "600100012", "1972-04-11", "conservador", 1, 1, "2025-01-10", "bloqueado"),
]

PRODUCTOS = [
    (1, "Indexa RV Global", "fondo_indexado", 1, "EUR", 5, 0.0035, "2020-01-15", "activo"),
    (2, "Indexa RF Europa", "fondo_indexado", 1, "EUR", 3, 0.0025, "2020-01-15", "activo"),
    (3, "Vanguard Global Stock", "fondo_indexado", 2, "USD", 5, 0.0018, "2019-06-01", "activo"),
    (4, "Fidelity Global Focus", "fondo_activo", 4, "EUR", 6, 0.0175, "2018-03-12", "activo"),
    (5, "BlackRock World Health", "fondo_activo", 3, "USD", 5, 0.0150, "2021-05-20", "activo"),
    (6, "iShares Core MSCI World", "etf", 3, "EUR", 5, 0.0020, "2017-09-08", "activo"),
    (7, "Vanguard S&P 500 ETF", "etf", 2, "USD", 5, 0.0007, "2016-11-30", "activo"),
    (8, "Bitcoin", "cripto", 5, "EUR", 7, 0.0100, "2015-01-01", "activo"),
    (9, "Ethereum", "cripto", 5, "EUR", 7, 0.0100, "2016-01-01", "activo"),
    (10, "Oro físico", "metal", None, "EUR", 4, 0.0050, "2012-01-01", "activo"),
    (11, "Plata física", "metal", None, "EUR", 5, 0.0060, "2012-01-01", "activo"),
    (12, "Cuenta Remunerada 12M", "cuenta_remunerada", None, "EUR", 1, 0.0000, "2022-01-01", "activo"),
]

FONDOS = [
    (1, "MSCI World", "indexada", 0.85),
    (2, "Bloomberg Euro Aggregate", "indexada", 0.05),
    (3, "MSCI World", "indexada", 0.95),
    (4, "MSCI World", "activa", 0.90),
    (5, "MSCI World Health Care", "activa", 0.95),
]

ETFS = [
    (6, "MSCI World", "física"),
    (7, "S&P 500", "física"),
]

CRIPTOS = [
    (8, "Bitcoin", "alta"),
    (9, "Ethereum", "alta"),
]

METALES = [
    (10, "oro", "onza"),
    (11, "plata", "onza"),
]

CUENTAS_REMUNERADAS = [
    (12, 0.0250, 12),
]

CUENTAS = [
    (1, 1, "ES91210000000000000001", "corriente", 12500.00, "EUR", "2023-01-15", "activa"),
    (2, 1, "ES91210000000000000002", "inversión", 48000.00, "EUR", "2023-01-20", "activa"),
    (3, 2, "ES91210000000000000003", "ahorro", 30000.00, "EUR", "2023-02-20", "activa"),
    (4, 2, "ES91210000000000000004", "inversión", 22000.00, "EUR", "2023-03-01", "activa"),
    (5, 3, "ES91210000000000000005", "corriente", 8000.00, "EUR", "2023-03-10", "activa"),
    (6, 3, "ES91210000000000000006", "inversión", 65000.00, "EUR", "2023-03-15", "activa"),
    (7, 4, "ES91210000000000000007", "ahorro", 41000.00, "EUR", "2023-04-05", "activa"),
    (8, 5, "ES91210000000000000008", "inversión", 35000.00, "EUR", "2023-06-12", "activa"),
    (9, 6, "ES91210000000000000009", "inversión", 15000.00, "EUR", "2024-01-22", "activa"),
    (10, 7, "ES91210000000000000010", "corriente", 9500.00, "EUR", "2024-02-14", "activa"),
    (11, 8, "ES91210000000000000011", "ahorro", 60000.00, "EUR", "2024-03-01", "activa"),
    (12, 9, "ES91210000000000000012", "inversión", 27000.00, "EUR", "2024-04-18", "activa"),
    (13, 11, "ES91210000000000000013", "inversión", 18000.00, "EUR", "2024-09-15", "activa"),
    (14, 12, "ES91210000000000000014", "corriente", 3000.00, "EUR", "2025-01-10", "bloqueada"),
]

OPERACIONES = [
    (1, 2, 1, "compra", 120.0, 100.50, 4.20, "2024-01-10", "ejecutada"),
    (2, 2, 1, "compra", 80.0, 102.30, 2.80, "2024-03-15", "ejecutada"),
    (3, 2, 3, "compra", 50.0, 85.00, 2.10, "2024-02-01", "ejecutada"),
    (4, 2, 8, "compra", 0.15, 42000.00, 6.30, "2024-04-20", "ejecutada"),
    (5, 2, 1, "venta", 20.0, 108.10, 1.20, "2024-09-10", "ejecutada"),
    (6, 4, 2, "suscripción", 200.0, 52.40, 3.60, "2024-01-25", "ejecutada"),
    (7, 4, 4, "suscripción", 100.0, 78.60, 7.80, "2024-02-10", "ejecutada"),
    (8, 4, 10, "compra", 2.0, 1850.00, 9.25, "2024-03-05", "ejecutada"),
    (9, 6, 6, "compra", 200.0, 92.30, 4.00, "2024-01-15", "ejecutada"),
    (10, 6, 7, "compra", 100.0, 410.00, 5.00, "2024-02-20", "ejecutada"),
    (11, 6, 9, "compra", 2.5, 2800.00, 7.00, "2024-03-12", "ejecutada"),
    (12, 6, 6, "compra", 50.0, 96.10, 1.50, "2024-08-05", "ejecutada"),
    (13, 8, 3, "compra", 75.0, 88.20, 3.10, "2024-01-30", "ejecutada"),
    (14, 8, 5, "compra", 60.0, 62.40, 3.50, "2024-04-10", "ejecutada"),
    (15, 8, 11, "compra", 10.0, 28.50, 1.80, "2024-05-15", "ejecutada"),
    (16, 9, 8, "compra", 0.05, 45000.00, 2.25, "2024-06-01", "ejecutada"),
    (17, 9, 9, "compra", 0.8, 3100.00, 2.48, "2024-07-01", "ejecutada"),
    (18, 9, 8, "venta", 0.02, 52000.00, 1.04, "2024-11-20", "ejecutada"),
    (19, 11, 2, "suscripción", 300.0, 51.80, 5.40, "2024-03-10", "ejecutada"),
    (20, 11, 12, "suscripción", 10000.0, 1.00, 0.00, "2024-03-15", "ejecutada"),
    (21, 12, 4, "suscripción", 120.0, 80.10, 9.60, "2024-05-01", "ejecutada"),
    (22, 12, 8, "compra", 0.08, 47000.00, 3.76, "2024-06-15", "ejecutada"),
    (23, 13, 6, "compra", 90.0, 94.50, 1.80, "2024-10-01", "ejecutada"),
    (24, 13, 1, "compra", 40.0, 109.20, 1.40, "2024-10-15", "ejecutada"),
    (25, 1, None, "ingreso", 0.0, 1200.00, 0.00, "2024-01-05", "ejecutada"),
    (26, 3, None, "ingreso", 0.0, 2000.00, 0.00, "2024-02-05", "ejecutada"),
    (27, 5, None, "ingreso", 0.0, 1500.00, 0.00, "2024-03-05", "ejecutada"),
    (28, 7, None, "ingreso", 0.0, 800.00, 0.00, "2024-04-05", "ejecutada"),
    (29, 10, None, "ingreso", 0.0, 500.00, 0.00, "2024-05-05", "ejecutada"),
    (30, 14, None, "retirada", 0.0, 1000.00, 0.00, "2024-06-05", "cancelada"),
    (31, 2, 1, "compra", 30.0, 112.00, 1.10, "2025-01-10", "pendiente"),
    (32, 6, 7, "venta", 20.0, 435.00, 2.00, "2025-02-10", "ejecutada"),
    (33, 8, 3, "compra", 25.0, 92.40, 0.90, "2025-02-15", "ejecutada"),
    (34, 12, 9, "compra", 0.3, 3400.00, 1.02, "2025-03-01", "ejecutada"),
    (35, 13, 6, "compra", 10.0, 99.80, 0.60, "2025-03-15", "ejecutada"),
]

POSICIONES = [
    (2, 1, 180.0, 101.03, "2025-03-31"),
    (2, 3, 50.0, 85.00, "2025-03-31"),
    (2, 8, 0.15, 42000.00, "2025-03-31"),
    (4, 2, 200.0, 52.40, "2025-03-31"),
    (4, 4, 100.0, 78.60, "2025-03-31"),
    (4, 10, 2.0, 1850.00, "2025-03-31"),
    (6, 6, 250.0, 93.06, "2025-03-31"),
    (6, 7, 80.0, 410.00, "2025-03-31"),
    (6, 9, 2.5, 2800.00, "2025-03-31"),
    (8, 3, 100.0, 89.25, "2025-03-31"),
    (8, 5, 60.0, 62.40, "2025-03-31"),
    (8, 11, 10.0, 28.50, "2025-03-31"),
    (9, 8, 0.03, 45000.00, "2025-03-31"),
    (9, 9, 0.8, 3100.00, "2025-03-31"),
    (11, 2, 300.0, 51.80, "2025-03-31"),
    (11, 12, 10000.0, 1.00, "2025-03-31"),
    (12, 4, 120.0, 80.10, "2025-03-31"),
    (12, 8, 0.08, 47000.00, "2025-03-31"),
    (13, 6, 100.0, 94.98, "2025-03-31"),
    (13, 1, 40.0, 109.20, "2025-03-31"),
]

COTIZACIONES = [
    (1, "2025-01-31", 111.20, "EUR"), (1, "2025-02-28", 112.50, "EUR"), (1, "2025-03-31", 113.80, "EUR"),
    (2, "2025-03-31", 53.10, "EUR"),
    (3, "2025-03-31", 93.40, "USD"),
    (4, "2025-03-31", 82.20, "EUR"),
    (5, "2025-03-31", 64.80, "USD"),
    (6, "2025-01-31", 97.10, "EUR"), (6, "2025-02-28", 98.40, "EUR"), (6, "2025-03-31", 100.20, "EUR"),
    (7, "2025-03-31", 438.00, "USD"),
    (8, "2025-01-31", 48500.00, "EUR"), (8, "2025-02-28", 47200.00, "EUR"), (8, "2025-03-31", 49800.00, "EUR"),
    (9, "2025-03-31", 3450.00, "EUR"),
    (10, "2025-03-31", 1920.00, "EUR"),
    (11, "2025-03-31", 29.80, "EUR"),
    (12, "2025-03-31", 1.00, "EUR"),
]

WATCHLIST = [
    (1, 6, "2024-06-01", "Seguimiento del ETF global"),
    (1, 8, "2024-07-15", "Posible entrada escalonada"),
    (3, 9, "2024-08-01", "Alta volatilidad"),
    (4, 10, "2024-09-01", "Cobertura en oro"),
    (5, 4, "2024-10-01", "Fondo de gestión activa"),
    (6, 8, "2024-11-01", "Cripto"),
    (7, 2, "2025-01-05", "Renta fija europea"),
    (8, 11, "2025-02-01", "Plata"),
    (9, 1, "2025-02-15", "Fondo indexado global"),
    (11, 7, "2025-03-01", "ETF S&P 500"),
]

AUDITORIA = [
    (1, "clientes", "UPDATE", 10, "sistema", "2025-01-10 09:00:00", "Estado cambiado a inactivo"),
    (2, "cuentas", "UPDATE", 14, "sistema", "2025-01-10 09:05:00", "Cuenta bloqueada por seguridad"),
]


def insert_sql(table: str, columns: list[str], rows: list[tuple]) -> str:
    cols = ", ".join(columns)
    values = []
    for row in rows:
        vals = []
        for v in row:
            if v is None:
                vals.append("NULL")
            elif isinstance(v, (int, float)):
                vals.append(str(v))
            else:
                vals.append("'" + str(v).replace("'", "''") + "'")
        values.append("(" + ", ".join(vals) + ")")
    return f"INSERT INTO {table} ({cols}) VALUES\n  " + ",\n  ".join(values) + ";\n"


def build_sql() -> str:
    parts = ["-- InverBank · base de datos didáctica\n-- Generado por build_inverbank.py\n\nPRAGMA foreign_keys = ON;\n\n", SCHEMA, "\n"]
    parts.append(insert_sql("oficinas", ["id", "nombre", "ciudad", "pais"], OFICINAS))
    parts.append(insert_sql("gestoras", ["id", "nombre", "pais"], GESTORAS))
    parts.append(insert_sql("gestores", ["id", "nombre", "apellidos", "id_oficina", "puesto", "email"], GESTORES))
    parts.append(insert_sql("clientes", ["id", "nombre", "apellidos", "email", "telefono", "fecha_nacimiento", "perfil_riesgo", "id_oficina", "id_gestor", "fecha_alta", "estado"], CLIENTES))
    parts.append(insert_sql("productos", ["id", "nombre", "tipo", "id_gestora", "divisa", "riesgo", "comision", "fecha_alta", "estado"], PRODUCTOS))
    parts.append(insert_sql("fondos", ["id_producto", "benchmark", "gestion", "renta_variable"], FONDOS))
    parts.append(insert_sql("etfs", ["id_producto", "indice", "replicacion"], ETFS))
    parts.append(insert_sql("criptos", ["id_producto", "red", "capitalizacion"], CRIPTOS))
    parts.append(insert_sql("metales", ["id_producto", "metal", "unidad"], METALES))
    parts.append(insert_sql("cuentas_remuneradas", ["id_producto", "tin", "plazo_meses"], CUENTAS_REMUNERADAS))
    parts.append(insert_sql("cuentas", ["id", "id_cliente", "iban", "tipo", "saldo", "divisa", "fecha_apertura", "estado"], CUENTAS))
    parts.append(insert_sql("operaciones", ["id", "id_cuenta", "id_producto", "tipo", "cantidad", "precio", "comision", "fecha", "estado"], OPERACIONES))
    parts.append(insert_sql("posiciones", ["id_cuenta", "id_producto", "cantidad", "precio_medio", "fecha_actualizacion"], POSICIONES))
    parts.append(insert_sql("cotizaciones", ["id_producto", "fecha", "precio", "moneda"], COTIZACIONES))
    parts.append(insert_sql("watchlist", ["id_cliente", "id_producto", "fecha_alta", "notas"], WATCHLIST))
    parts.append(insert_sql("auditoria", ["id", "tabla", "operacion", "id_registro", "usuario", "fecha", "detalle"], AUDITORIA))
    return "".join(parts)


def build_pg() -> str:
    pg = build_sql()
    # Conversión para PostgreSQL: identidad solo en claves propias, no en FK 1:1.
    pg = pg.replace("INTEGER PRIMARY KEY", "INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY")
    pg = pg.replace("PRAGMA foreign_keys = ON;", "-- PostgreSQL: las claves foráneas se validan por defecto")
    pg = pg.replace("AUTOINCREMENT", "")
    # Los subtipos comparten la clave del producto: no son columnas autogeneradas.
    for table in ["fondos", "etfs", "criptos", "metales", "cuentas_remuneradas"]:
        pg = pg.replace(
            f"CREATE TABLE {table} (\n    id_producto INTEGER GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY REFERENCES",
            f"CREATE TABLE {table} (\n    id_producto INTEGER PRIMARY KEY REFERENCES",
        )
    # Tipos monetarios y cantidades.
    pg = pg.replace("comision REAL", "comision NUMERIC(10,4)")
    pg = pg.replace("saldo REAL", "saldo NUMERIC(14,2)")
    pg = pg.replace("cantidad REAL", "cantidad NUMERIC(14,4)")
    pg = pg.replace("precio REAL", "precio NUMERIC(14,4)")
    pg = pg.replace("precio_medio REAL", "precio_medio NUMERIC(14,4)")
    pg = pg.replace("renta_variable REAL", "renta_variable NUMERIC(5,2)")
    pg = pg.replace("tin REAL", "tin NUMERIC(5,4)")
    # Evita el comentario duplicado del PRAGMA.
    pg = pg.replace(
        "-- PostgreSQL: las claves foráneas se validan por defecto\n\n\n-- PostgreSQL: las claves foráneas se validan por defecto\n",
        "-- PostgreSQL: las claves foráneas se validan por defecto\n",
    )
    return pg


def main() -> None:
    sql = build_sql()
    SQL.write_text(sql, encoding="utf-8")
    PG.write_text(build_pg(), encoding="utf-8")
    if DB.exists():
        DB.unlink()
    conn = sqlite3.connect(DB)
    conn.executescript(sql)
    conn.commit()
    conn.close()
    print(f"Creado {DB} ({DB.stat().st_size} bytes)")
    print(f"Creado {SQL}")
    print(f"Creado {PG}")


if __name__ == "__main__":
    main()
