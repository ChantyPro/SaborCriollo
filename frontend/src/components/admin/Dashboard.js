import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    productos: 0, categorias: 0, usuarios: 0, sucursales: 0, mesas: 0, pedidos: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [prod, cat, users, suc, mes, ped] = await Promise.all([
          API.get('/productos'),
          API.get('/categorias'),
          API.get('/usuarios'),
          API.get('/sucursales'),
          API.get('/mesas'),
          API.get('/pedidos'),
        ]);
        setStats({
          productos: prod.data.datos?.length || prod.data.total || 0,
          categorias: cat.data.datos?.length || cat.data.total || 0,
          usuarios: users.data.datos?.length || users.data.total || 0,
          sucursales: suc.data.datos?.length || suc.data.total || 0,
          mesas: mes.data.datos?.length || mes.data.total || 0,
          pedidos: ped.data.datos?.length || ped.data.total || 0,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Productos', value: stats.productos, icon: 'bi-basket', color: 'primary', link: '/admin/productos' },
    { label: 'Categorías', value: stats.categorias, icon: 'bi-tags', color: 'success', link: '/admin/categorias' },
    { label: 'Usuarios', value: stats.usuarios, icon: 'bi-people', color: 'info', link: '/admin/usuarios' },
    { label: 'Sucursales', value: stats.sucursales, icon: 'bi-geo-alt', color: 'warning', link: '/admin/sucursales' },
    { label: 'Mesas', value: stats.mesas, icon: 'bi-grid', color: 'secondary', link: '/admin/mesas' },
    { label: 'Pedidos', value: stats.pedidos, icon: 'bi-receipt', color: 'danger', link: '/admin/pedidos' },
  ];

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-speedometer2 me-2"></i>Dashboard Administrativo</h4>
      <div className="row g-3">
        {cards.map((c, i) => (
          <div className="col-md-4 col-lg-2" key={i}>
            <Link to={c.link} className="text-decoration-none">
              <div className={`card border-${c.color} shadow-sm h-100`}>
                <div className="card-body text-center">
                  <i className={`bi ${c.icon} fs-1 text-${c.color}`}></i>
                  <h5 className={`mt-2 text-${c.color}`}>{c.value}</h5>
                  <p className="text-muted mb-0">{c.label}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
