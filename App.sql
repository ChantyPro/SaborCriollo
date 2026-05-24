-- Script de creación de la base de datos para el sistema de restaurante

CREATE SCHEMA IF NOT EXISTS app;

CREATE TABLE IF NOT EXISTS app.roles (
  id_rol SERIAL PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.usuarios (
  id_usuario SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  id_rol INTEGER NOT NULL REFERENCES app.roles(id_rol) ON DELETE RESTRICT,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  fecha_creacion TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS app.categorias_menu (
  id_categoria SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL UNIQUE,
  descripcion TEXT,
  imagen_url TEXT,
  activa BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.productos_menu (
  id_producto SERIAL PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion TEXT,
  precio NUMERIC(10, 2) NOT NULL CHECK (precio >= 0),
  id_categoria INTEGER NOT NULL REFERENCES app.categorias_menu(id_categoria) ON DELETE RESTRICT,
  disponible BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.sucursales (
  id_sucursal SERIAL PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL UNIQUE,
  direccion TEXT,
  telefono VARCHAR(30),
  disponible BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.mesas (
  id_mesa SERIAL PRIMARY KEY,
  numero INTEGER NOT NULL,
  capacidad INTEGER NOT NULL CHECK (capacidad > 0),
  id_sucursal INTEGER NOT NULL REFERENCES app.sucursales(id_sucursal) ON DELETE CASCADE,
  disponible BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (numero, id_sucursal)
);

CREATE TABLE IF NOT EXISTS app.estados_pedido (
  id_estado SERIAL PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.pedidos (
  id_pedido SERIAL PRIMARY KEY,
  id_usuario_cliente INTEGER NOT NULL REFERENCES app.usuarios(id_usuario) ON DELETE RESTRICT,
  id_sucursal INTEGER NOT NULL REFERENCES app.sucursales(id_sucursal) ON DELETE RESTRICT,
  id_mesa INTEGER REFERENCES app.mesas(id_mesa) ON DELETE SET NULL,
  id_estado INTEGER NOT NULL REFERENCES app.estados_pedido(id_estado) ON DELETE RESTRICT,
  total NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (total >= 0),
  tipo_entrega VARCHAR(20) NOT NULL CHECK (tipo_entrega IN ('local', 'domicilio')),
  fecha_pedido TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS app.pedido_items (
  id_item SERIAL PRIMARY KEY,
  id_pedido INTEGER NOT NULL REFERENCES app.pedidos(id_pedido) ON DELETE CASCADE,
  id_producto INTEGER NOT NULL REFERENCES app.productos_menu(id_producto) ON DELETE RESTRICT,
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(10, 2) NOT NULL CHECK (precio_unitario >= 0)
);

CREATE TABLE IF NOT EXISTS app.domicilios (
  id_domicilio SERIAL PRIMARY KEY,
  id_pedido INTEGER NOT NULL UNIQUE REFERENCES app.pedidos(id_pedido) ON DELETE CASCADE,
  direccion TEXT NOT NULL,
  telefono VARCHAR(30) NOT NULL,
  estado VARCHAR(50) NOT NULL DEFAULT 'pendiente'
);

CREATE TABLE IF NOT EXISTS app.metodos_pago (
  id_metodo SERIAL PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  descripcion TEXT,
  activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS app.pagos (
  id_pago SERIAL PRIMARY KEY,
  id_pedido INTEGER NOT NULL REFERENCES app.pedidos(id_pedido) ON DELETE CASCADE,
  id_metodo_pago INTEGER NOT NULL REFERENCES app.metodos_pago(id_metodo) ON DELETE RESTRICT,
  monto NUMERIC(12, 2) NOT NULL CHECK (monto >= 0),
  referencia VARCHAR(200),
  fecha_pago TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO app.roles (nombre, descripcion)
VALUES
  ('admin', 'Administrador con acceso completo'),
  ('manager', 'Gerente con permisos de gestión del negocio'),
  ('waiter', 'Mesero con permisos de tomar pedidos y ver mesas'),
  ('cliente', 'Cliente con acceso a sus pedidos y al menú')
ON CONFLICT DO NOTHING;
