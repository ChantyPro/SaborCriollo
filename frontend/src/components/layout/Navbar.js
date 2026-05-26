import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <i className="bi bi-shop me-2"></i>
          Sabor Criollo
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {user?.rol === 'admin' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">Dashboard</Link>
                </li>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    Gestión
                  </a>
                  <ul className="dropdown-menu">
                    <li><Link className="dropdown-item" to="/admin/categorias">Categorías</Link></li>
                    <li><Link className="dropdown-item" to="/admin/productos">Productos</Link></li>
                    <li><Link className="dropdown-item" to="/admin/usuarios">Usuarios</Link></li>
                    <li><Link className="dropdown-item" to="/admin/sucursales">Sucursales</Link></li>
                    <li><Link className="dropdown-item" to="/admin/mesas">Mesas</Link></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin/pedidos">Pedidos</Link>
                </li>
              </>
            )}
            {(user?.rol === 'waiter' || user?.rol === 'mesero') && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/waiter">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/waiter/menu">Menú</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/waiter/mesas">Mesas</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/waiter/nuevo-pedido">Nuevo Pedido</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/waiter/pedidos">Pedidos</Link>
                </li>
              </>
            )}
            {user?.rol === 'cliente' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/client">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/menu">Menú</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/nuevo-pedido">Pedido Local</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/domicilio">Domicilio</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/client/pedidos">Mis Pedidos</Link>
                </li>
              </>
            )}
          </ul>
          <ul className="navbar-nav">
            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                <i className="bi bi-person-circle me-1"></i>
                {user?.nombre}
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><span className="dropdown-item-text text-muted">
                  <i className="bi bi-shield me-1"></i>
                  {user?.rol === 'admin' ? 'Administrador' : (user?.rol === 'waiter' || user?.rol === 'mesero') ? 'Mesero' : (user?.rol === 'cliente' ? 'Cliente' : user?.rol)}
                </span></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item text-danger" onClick={handleLogout}>
                  <i className="bi bi-box-arrow-right me-1"></i>Cerrar sesión
                </button></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
