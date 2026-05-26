import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ pedidosActivos: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const pedidosRes = await API.get('/pedidos');
        const pedidos = pedidosRes.data.datos || [];
        setStats({
          pedidosActivos: pedidos.filter((p) => {
            const nombre = p.estado_nombre?.toLowerCase();
            return nombre !== 'entregado' && nombre !== 'cancelado';
          }).length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-house-door me-2"></i>Panel Cliente</h4>
      <div className="row g-3">
        <div className="col-md-6">
          <Link to="/client/pedidos" className="text-decoration-none">
            <div className="card border-warning shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-receipt fs-1 text-warning"></i>
                <h3 className="text-warning mt-2">{stats.pedidosActivos}</h3>
                <p className="text-muted mb-0">Pedidos Activos</p>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/client/menu" className="text-decoration-none">
            <div className="card border-info shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-book fs-1 text-info"></i>
                <p className="text-muted mb-0 mt-2">Ver Menú</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="row g-3 mt-2">
        <div className="col-md-6">
          <Link to="/client/nuevo-pedido" className="btn btn-danger w-100 p-3">
            <i className="bi bi-plus-circle me-2"></i>Nuevo Pedido (Local)
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/client/domicilio" className="btn btn-primary w-100 p-3">
            <i className="bi bi-truck me-2"></i>Pedir a Domicilio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
