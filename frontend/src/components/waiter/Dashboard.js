import React, { useEffect, useState } from 'react';
import API from '../../api/axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({ mesas: 0, pedidosActivos: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [mesasRes, pedidosRes] = await Promise.all([
          API.get('/mesas'),
          API.get('/pedidos'),
        ]);
        const mesas = mesasRes.data.datos || [];
        const pedidos = pedidosRes.data.datos || [];
        setStats({
          mesas: mesas.filter((m) => m.disponible).length,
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
      <h4 className="mb-4"><i className="bi bi-speedometer2 me-2"></i>Panel Mesero</h4>
      <div className="row g-3">
        <div className="col-md-6">
          <Link to="/waiter/mesas" className="text-decoration-none">
            <div className="card border-success shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-grid fs-1 text-success"></i>
                <h3 className="text-success mt-2">{stats.mesas}</h3>
                <p className="text-muted mb-0">Mesas Disponibles</p>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/waiter/pedidos" className="text-decoration-none">
            <div className="card border-warning shadow-sm">
              <div className="card-body text-center">
                <i className="bi bi-receipt fs-1 text-warning"></i>
                <h3 className="text-warning mt-2">{stats.pedidosActivos}</h3>
                <p className="text-muted mb-0">Pedidos Activos</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
      <div className="row g-3 mt-2">
        <div className="col-md-6">
          <Link to="/waiter/menu" className="btn btn-outline-primary w-100 p-3">
            <i className="bi bi-book me-2"></i>Ver Menú
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/waiter/nuevo-pedido" className="btn btn-danger w-100 p-3">
            <i className="bi bi-plus-circle me-2"></i>Nuevo Pedido
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
