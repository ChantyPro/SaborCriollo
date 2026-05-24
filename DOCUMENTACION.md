# Documentación Técnica - Sabor Criollo

## Nombre del Proyecto e Integrantes

**Proyecto:** Sabor Criollo - Sistema de Gestión de Pedidos para Restaurante

**Integrantes:**
- Bryan Lex (bryanlex23)
- [Nombre del compañero 1]
- [Nombre del compañero 2]
- [Nombre del compañero 3]

---

## Descripción del Proyecto

Sistema web para la gestión de pedidos de un restaurante llamado "Sabor Criollo". Permite a los administradores gestionar el catálogo de productos, categorías, sucursales, mesas, usuarios y pedidos. Los meseros pueden consultar el menú, gestionar mesas, crear pedidos y actualizar su estado. La aplicación cuenta con autenticación JWT y control de acceso basado en roles.

**Tecnologías utilizadas:**
- **Base de datos:** PostgreSQL (filess.io)
- **Backend:** Node.js + Express.js
- **Frontend:** React + React Router + Bootstrap
- **Autenticación:** JWT + bcryptjs

---

## Arquitectura del Sistema

La aplicación sigue una arquitectura de tres capas:

1. **Capa de presentación (Frontend - React):** Interfaz de usuario que consume la API REST. Maneja la autenticación mediante tokens JWT almacenados en localStorage y los envía automáticamente en cada petición mediante un interceptor de Axios.

2. **Capa de lógica de negocio (Backend - Express.js):** API REST que expone endpoints para cada entidad del sistema. Implementa middleware de autenticación (verifyJwt) y autorización por roles (authorizeRoles). Cada entidad sigue el patrón Controlador-Modelo.

3. **Capa de datos (PostgreSQL):** Base de datos relacional con esquema `app`. Contiene 11 tablas con claves primarias, foráneas y restricciones de integridad.

**Flujo de autenticación:**
- El usuario inicia sesión → backend valida credenciales → devuelve JWT + datos del usuario
- El frontend almacena el token en localStorage
- Cada petición protegida incluye el token en el header `Authorization: Bearer <token>`
- Si el token expira o es inválido, el backend responde 401 y el frontend redirige al login

---

## Diagrama de Base de Datos (Entidad-Relación)

### Tablas del Sistema

```
app.roles (id_rol PK, nombre, descripcion, activo)
  |
  |< 1:N
  |
app.usuarios (id_usuario PK, nombre, email, password_hash, id_rol FK, activo, fecha_creacion)
  |
  |< 1:N (cliente)
  |
app.pedidos (id_pedido PK, id_usuario_cliente FK, id_sucursal FK, id_mesa FK, id_estado FK, total, tipo_entrega, fecha_pedido)
  |
  |< 1:N
  |
app.pedido_items (id_item PK, id_pedido FK, id_producto FK, cantidad, precio_unitario)
  |
  |< N:1
  |
app.productos_menu (id_producto PK, nombre, descripcion, precio, id_categoria FK, disponible)
  |
  |< N:1
  |
app.categorias_menu (id_categoria PK, nombre, descripcion, imagen_url, activa)

app.sucursales (id_sucursal PK, nombre, direccion, telefono, disponible)
  |
  |< 1:N
  |
app.mesas (id_mesa PK, numero, capacidad, id_sucursal FK, disponible) UNIQUE(numero, id_sucursal)

app.estados_pedido (id_estado PK, nombre, descripcion, activo)
  |
  |< 1:N
  | 
app.pedidos --- (id_estado FK)

app.metodos_pago (id_metodo PK, nombre, descripcion, activo)
  |
  |< 1:N
  |
app.pagos (id_pago PK, id_pedido FK, id_metodo_pago FK, monto, referencia, fecha_pago)

app.domicilios (id_domicilio PK, id_pedido FK UNIQUE, direccion, telefono, estado)
```

### Explicación de la Estructura

- **roles:** Define los roles del sistema (admin, manager, waiter, cliente).
- **usuarios:** Usuarios del sistema, cada uno con un rol asignado.
- **categorias_menu:** Categorías para clasificar los productos del menú.
- **productos_menu:** Productos disponibles, cada uno pertenece a una categoría.
- **sucursales:** Sucursales físicas del restaurante.
- **mesas:** Mesas de cada sucursal, identificadas por número único por sucursal.
- **estados_pedido:** Catálogo de estados posibles para un pedido (pendiente, en preparación, listo, entregado, cancelado).
- **pedidos:** Pedidos realizados por clientes, asociados a una sucursal y opcionalmente a una mesa.
- **pedido_items:** Detalle de productos incluidos en cada pedido.
- **domicilios:** Información de envío para pedidos a domicilio.
- **metodos_pago:** Catálogo de métodos de pago.
- **pagos:** Registro de pagos asociados a pedidos.

**Restricciones de integridad:**
- ON DELETE RESTRICT en la mayoría de las relaciones para evitar borrados en cascada no deseados
- ON DELETE CASCADE en pedido_items y pagos (dependen del pedido)
- CHECK (precio >= 0) en productos y pedido_items
- CHECK (cantidad > 0) en pedido_items
- CHECK (capacidad > 0) en mesas
- CHECK (total >= 0) en pedidos
- CHECK (monto >= 0) en pagos

---

## Diagrama de Casos de Uso "Cero"

```
                    +-----------------------------------+
                    |         SABOR CRIOLLO              |
                    +-----------------------------------+
                    |                                   |
    +---------------+       +---------------------------+
    |    ADMIN      |       |         WAITER            |
    +---------------+       +---------------------------+
    |               |       |                           |
    |- Gestionar     |       |- Ver menú                |
    |  productos    |       |                           |
    |- Gestionar     |       |- Gestionar mesas         |
    |  categorías   |       |  (cambiar disponibilidad)|
    |- Gestionar     |       |                           |
    |  usuarios     |       |- Crear pedidos           |
    |- Gestionar     |       |                           |
    |  sucursales   |       |- Actualizar estado       |
    |               |       |  de pedidos              |
    |- Gestionar     |       |                           |
    |  mesas        |       |- Ver detalles de         |
    |               |       |  pedidos                 |
    |- Gestionar     |       |                           |
    |  pedidos      |       +---------------------------+
    |  (todos)      |
    +---------------+
                    |                                   |
    +---------------+-----------------------------------+
    |                CLIENTE (REGISTRO)                  |
    |   - Registrarse / Iniciar sesión                  |
    +---------------------------------------------------+
```

**Roles implementados:**
1. **Admin (Administrador):** Acceso completo a todas las funcionalidades de gestión.
2. **Waiter/Mesero:** Acceso limitado a menú, mesas y pedidos para toma de pedidos.

---

## Documentación de Endpoints

### Autenticación

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| POST | /api/auth/register | Registrar nuevo usuario | Público | No |
| POST | /api/auth/login | Iniciar sesión | Público | No |

### Roles

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/roles | Listar todos los roles | admin | Sí |
| GET | /api/roles/:id | Obtener un rol por ID | admin | Sí |
| POST | /api/roles | Crear un nuevo rol | admin | Sí |
| PUT | /api/roles/:id | Actualizar un rol | admin | Sí |
| DELETE | /api/roles/:id | Eliminar un rol | admin | Sí |

### Usuarios

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/usuarios | Listar todos los usuarios | admin | Sí |
| GET | /api/usuarios/:id | Obtener usuario por ID | admin | Sí |
| PUT | /api/usuarios/:id | Actualizar un usuario | admin | Sí |
| DELETE | /api/usuarios/:id | Eliminar un usuario | admin | Sí |

### Categorías

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/categorias | Listar categorías | admin, manager, waiter | Sí |
| GET | /api/categorias/:id | Obtener categoría por ID | admin, manager, waiter | Sí |
| POST | /api/categorias | Crear categoría | admin, manager | Sí |
| PUT | /api/categorias/:id | Actualizar categoría | admin, manager | Sí |
| DELETE | /api/categorias/:id | Eliminar categoría | admin, manager | Sí |

### Productos

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/productos | Listar productos | admin, manager, waiter | Sí |
| GET | /api/productos/:id | Obtener producto por ID | admin, manager, waiter | Sí |
| POST | /api/productos | Crear producto | admin, manager | Sí |
| PUT | /api/productos/:id | Actualizar producto | admin, manager | Sí |
| DELETE | /api/productos/:id | Eliminar producto | admin, manager | Sí |

### Sucursales

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/sucursales | Listar sucursales | admin, manager | Sí |
| GET | /api/sucursales/:id | Obtener sucursal por ID | admin, manager | Sí |
| POST | /api/sucursales | Crear sucursal | admin, manager | Sí |
| PUT | /api/sucursales/:id | Actualizar sucursal | admin, manager | Sí |
| DELETE | /api/sucursales/:id | Eliminar sucursal | admin, manager | Sí |

### Mesas

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/mesas | Listar mesas | admin, manager, waiter | Sí |
| GET | /api/mesas/:id | Obtener mesa por ID | admin, manager, waiter | Sí |
| POST | /api/mesas | Crear mesa | admin, manager | Sí |
| PUT | /api/mesas/:id | Actualizar mesa | admin, manager, waiter | Sí |
| DELETE | /api/mesas/:id | Eliminar mesa | admin, manager | Sí |

### Pedidos

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/pedidos | Listar pedidos (todos si admin/waiter, propios si cliente) | admin, manager, waiter, cliente | Sí |
| GET | /api/pedidos/:id | Obtener pedido por ID | admin, manager, waiter, cliente | Sí |
| POST | /api/pedidos | Crear pedido | admin, manager, waiter | Sí |
| PUT | /api/pedidos/:id | Actualizar pedido (ej. cambiar estado) | admin, manager, waiter | Sí |
| DELETE | /api/pedidos/:id | Eliminar pedido | admin, manager, waiter | Sí |

### Items de Pedido

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/pedido-items | Listar todos los items | admin, manager, waiter | Sí |
| GET | /api/pedido-items/:id | Obtener item por ID | admin, manager, waiter | Sí |
| GET | /api/pedido-items/pedido/:pedidoId | Items de un pedido específico | admin, manager, waiter | Sí |
| POST | /api/pedido-items | Crear item de pedido | admin, manager, waiter | Sí |
| PUT | /api/pedido-items/:id | Actualizar item | admin, manager, waiter | Sí |
| DELETE | /api/pedido-items/:id | Eliminar item | admin, manager, waiter | Sí |

### Estados de Pedido

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/estados-pedido | Listar estados | admin, manager, waiter | Sí |
| GET | /api/estados-pedido/:id | Obtener estado por ID | admin, manager, waiter | Sí |
| POST | /api/estados-pedido | Crear estado | admin, manager | Sí |
| PUT | /api/estados-pedido/:id | Actualizar estado | admin, manager | Sí |
| DELETE | /api/estados-pedido/:id | Eliminar estado | admin, manager | Sí |

### Domicilios

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/domicilios | Listar domicilios | admin, manager, waiter | Sí |
| GET | /api/domicilios/:id | Obtener domicilio por ID | admin, manager, waiter | Sí |
| POST | /api/domicilios | Crear domicilio | admin, manager, waiter | Sí |
| PUT | /api/domicilios/:id | Actualizar domicilio | admin, manager, waiter | Sí |
| DELETE | /api/domicilios/:id | Eliminar domicilio | admin, manager, waiter | Sí |

### Métodos de Pago

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/metodos-pago | Listar métodos de pago | admin, manager | Sí |
| GET | /api/metodos-pago/:id | Obtener método por ID | admin, manager | Sí |
| POST | /api/metodos-pago | Crear método de pago | admin, manager | Sí |
| PUT | /api/metodos-pago/:id | Actualizar método de pago | admin, manager | Sí |
| DELETE | /api/metodos-pago/:id | Eliminar método de pago | admin, manager | Sí |

### Pagos

| Método | Ruta | Descripción | Roles | JWT |
|--------|------|-------------|-------|-----|
| GET | /api/pagos | Listar pagos | admin, manager | Sí |
| GET | /api/pagos/:id | Obtener pago por ID | admin, manager | Sí |
| GET | /api/pagos/pedido/:pedidoId | Pagos de un pedido | admin, manager | Sí |
| POST | /api/pagos | Registrar pago | admin, manager | Sí |
| PUT | /api/pagos/:id | Actualizar pago | admin, manager | Sí |
| DELETE | /api/pagos/:id | Eliminar pago | admin, manager | Sí |

---

## Cómo Ejecutar el Proyecto

### Requisitos previos
- Node.js (v18 o superior)
- npm

### 1. Backend (Express.js)

```bash
# Desde la raíz del proyecto:
cd "C:\6 semestre\Proyecto progra"
npm install
npm start
```

El backend se iniciará en `http://localhost:3001`

### 2. Frontend (React)

```bash
# En otra terminal:
cd "C:\6 semestre\Proyecto progra\frontend"
npm install
npm start
```

El frontend se iniciará en `http://localhost:3000`

### 3. Abrir en el navegador
Visitar `http://localhost:3000`

---

## Credenciales de Prueba

Para probar el sistema, primero debes registrar usuarios desde la interfaz de registro y luego iniciar sesión. El registro crea usuarios con rol "cliente" por defecto. Para crear usuarios administradores o meseros, usa un usuario admin existente desde el panel de administración.

---
