import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AdminDashboard from './components/admin/Dashboard';
import AdminCategorias from './components/admin/Categorias';
import AdminProductos from './components/admin/Productos';
import AdminUsuarios from './components/admin/Usuarios';
import AdminSucursales from './components/admin/Sucursales';
import AdminMesas from './components/admin/Mesas';
import AdminPedidos from './components/admin/Pedidos';
import WaiterDashboard from './components/waiter/Dashboard';
import WaiterMenu from './components/waiter/Menu';
import WaiterMesas from './components/waiter/Mesas';
import WaiterNuevoPedido from './components/waiter/NuevoPedido';
import WaiterPedidos from './components/waiter/Pedidos';
import ClientDashboard from './components/client/Dashboard';
import ClientMenu from './components/client/Menu';
import ClientPedidos from './components/client/Pedidos';
import ClientNuevoPedido from './components/client/NuevoPedido';
import ClientDomicilio from './components/client/Domicilio';
import './App.css';

const Layout = ({ children }) => {
  const { user } = useAuth();
  return (
    <>
      {user && <Navbar />}
      <div className={user ? '' : ''}>
        {children}
      </div>
    </>
  );
};

const HomeRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.rol === 'admin') return <Navigate to="/admin" replace />;
  if (user.rol === 'waiter' || user.rol === 'mesero') return <Navigate to="/waiter" replace />;
  if (user.rol === 'cliente') return <Navigate to="/client" replace />;
  return <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<HomeRedirect />} />

          <Route path="/admin" element={
            <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/categorias" element={
            <ProtectedRoute roles={['admin']}><AdminCategorias /></ProtectedRoute>
          } />
          <Route path="/admin/productos" element={
            <ProtectedRoute roles={['admin']}><AdminProductos /></ProtectedRoute>
          } />
          <Route path="/admin/usuarios" element={
            <ProtectedRoute roles={['admin']}><AdminUsuarios /></ProtectedRoute>
          } />
          <Route path="/admin/sucursales" element={
            <ProtectedRoute roles={['admin']}><AdminSucursales /></ProtectedRoute>
          } />
          <Route path="/admin/mesas" element={
            <ProtectedRoute roles={['admin']}><AdminMesas /></ProtectedRoute>
          } />
          <Route path="/admin/pedidos" element={
            <ProtectedRoute roles={['admin']}><AdminPedidos /></ProtectedRoute>
          } />

          <Route path="/waiter" element={
            <ProtectedRoute roles={['waiter', 'mesero']}><WaiterDashboard /></ProtectedRoute>
          } />
          <Route path="/waiter/menu" element={
            <ProtectedRoute roles={['waiter', 'mesero']}><WaiterMenu /></ProtectedRoute>
          } />
          <Route path="/waiter/mesas" element={
            <ProtectedRoute roles={['waiter', 'mesero']}><WaiterMesas /></ProtectedRoute>
          } />
          <Route path="/waiter/nuevo-pedido" element={
            <ProtectedRoute roles={['waiter', 'mesero']}><WaiterNuevoPedido /></ProtectedRoute>
          } />
          <Route path="/waiter/pedidos" element={
            <ProtectedRoute roles={['waiter', 'mesero']}><WaiterPedidos /></ProtectedRoute>
          } />

          <Route path="/client" element={
            <ProtectedRoute roles={['cliente']}><ClientDashboard /></ProtectedRoute>
          } />
          <Route path="/client/menu" element={
            <ProtectedRoute roles={['cliente']}><ClientMenu /></ProtectedRoute>
          } />
          <Route path="/client/pedidos" element={
            <ProtectedRoute roles={['cliente']}><ClientPedidos /></ProtectedRoute>
          } />
          <Route path="/client/nuevo-pedido" element={
            <ProtectedRoute roles={['cliente']}><ClientNuevoPedido /></ProtectedRoute>
          } />
          <Route path="/client/domicilio" element={
            <ProtectedRoute roles={['cliente']}><ClientDomicilio /></ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </AuthProvider>
  );
};

export default App;
