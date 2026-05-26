

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./backend/routes/auth.routes');
const rolesRoutes = require('./backend/routes/roles.routes');
const usuariosRoutes = require('./backend/routes/usuarios.routes');
const categoriasRoutes = require('./backend/routes/categorias.routes');
const productosRoutes = require('./backend/routes/productos.routes');
const sucursalesRoutes = require('./backend/routes/sucursales.routes');
const mesasRoutes = require('./backend/routes/mesas.routes');
const pedidosRoutes = require('./backend/routes/pedidos.routes');
const pedidoItemsRoutes = require('./backend/routes/pedidoItems.routes');
const domiciliosRoutes = require('./backend/routes/domicilios.routes');
const metodosPagoRoutes = require('./backend/routes/metodosPago.routes');
const pagosRoutes = require('./backend/routes/pagos.routes');
const estadosPedidoRoutes = require('./backend/routes/estadosPedido.routes');

const { verifyJwt } = require('./backend/middlewares/auth');
const { authorizeRoles } = require('./backend/middlewares/roles');
const pool = require('./backend/config/db');

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.json({ ok: true, mensaje: 'Servidor activo' });
});

pool.connect()
  .then(() => console.log('Conectado a PostgreSQL - Restaurante_biggerbeen'))
  .catch((err) => console.error('Error de conexión:', err.message));

app.use('/api/auth', authRoutes);
app.use('/api/roles', verifyJwt, authorizeRoles('admin'), rolesRoutes);
app.use('/api/usuarios', verifyJwt, authorizeRoles('admin'), usuariosRoutes);
app.use('/api/categorias', verifyJwt, categoriasRoutes);
app.use('/api/productos', verifyJwt, productosRoutes);
app.use('/api/sucursales', verifyJwt, authorizeRoles('admin', 'manager', 'cliente'), sucursalesRoutes);
app.use('/api/mesas', verifyJwt, authorizeRoles('admin', 'manager', 'waiter', 'mesero'), mesasRoutes);
app.use('/api/pedidos', verifyJwt, authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), pedidosRoutes);
app.use('/api/pedido-items', verifyJwt, authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), pedidoItemsRoutes);
app.use('/api/domicilios', verifyJwt, authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), domiciliosRoutes);
app.use('/api/metodos-pago', verifyJwt, authorizeRoles('admin', 'manager', 'cliente'), metodosPagoRoutes);
app.use('/api/pagos', verifyJwt, authorizeRoles('admin', 'manager'), pagosRoutes);
app.use('/api/estados-pedido', verifyJwt, authorizeRoles('admin', 'manager', 'waiter', 'mesero', 'cliente'), estadosPedidoRoutes);

app.get('/ping', (req, res) => {
  res.json({ ok: true });
});
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: 'Recurso no encontrado' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));