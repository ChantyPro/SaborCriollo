import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const Pedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [estados, setEstados] = useState([]);
  const [selectedPedido, setSelectedPedido] = useState(null);
  const [items, setItems] = useState([]);

  const fetchData = async () => {
    const [pedRes, estRes] = await Promise.all([
      API.get('/pedidos'),
      API.get('/estados-pedido'),
    ]);
    setPedidos(pedRes.data.datos || []);
    setEstados(estRes.data.datos || []);
  };

  useEffect(() => { fetchData(); }, []);

  const handleViewItems = async (pedido) => {
    setSelectedPedido(pedido);
    try {
      const res = await API.get(`/pedido-items/pedido/${pedido.id_pedido}`);
      setItems(res.data.datos || []);
    } catch {
      setItems([]);
    }
  };

  const handleChangeStatus = async (id, newEstadoId) => {
    try {
      await API.put(`/pedidos/${id}`, { id_estado: newEstadoId });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al actualizar');
    }
  };

  const getStatusBadge = (nombre) => {
    const map = {
      'pendiente': 'warning',
      'preparación': 'info',
      'en preparación': 'info',
      'listo': 'primary',
      'entregado': 'success',
      'cancelado': 'danger',
    };
    return map[nombre?.toLowerCase()] || 'secondary';
  };

  const pedidosActivos = pedidos.filter((p) => {
    const n = p.estado_nombre?.toLowerCase();
    return n !== 'entregado' && n !== 'cancelado';
  });

  const pedidosFinalizados = pedidos.filter((p) => {
    const n = p.estado_nombre?.toLowerCase();
    return n === 'entregado' || n === 'cancelado';
  });

  const renderTable = (lista, titulo) => (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-dark text-white">
        <strong>{titulo} ({lista.length})</strong>
      </div>
      <div className="card-body p-0">
        <table className="table table-striped mb-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Mesa</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0 && (
              <tr><td colSpan="6" className="text-center text-muted py-3">No hay pedidos</td></tr>
            )}
            {lista.map((p) => (
              <tr key={p.id_pedido}>
                <td>{p.id_pedido}</td>
                <td>{p.cliente_nombre}</td>
                <td>{p.id_mesa || '-'}</td>
                <td>${parseFloat(p.total).toFixed(2)}</td>
                <td>
                  <select className={`form-select form-select-sm bg-${getStatusBadge(p.estado_nombre)} bg-opacity-10`}
                    value={p.id_estado}
                    onChange={(e) => handleChangeStatus(p.id_pedido, parseInt(e.target.value))}
                  >
                    {estados.map(e => (
                      <option key={e.id_estado} value={e.id_estado}>{e.nombre}</option>
                    ))}
                  </select>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-info" onClick={() => handleViewItems(p)}>
                    <i className="bi bi-eye"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-receipt me-2"></i>Pedidos</h4>
      <div className="row">
        <div className={selectedPedido ? 'col-md-8' : 'col-md-12'}>
          {renderTable(pedidosActivos, 'Pedidos Activos')}
          {renderTable(pedidosFinalizados, 'Pedidos Finalizados')}
        </div>
        {selectedPedido && (
          <div className="col-md-4">
            <div className="card shadow-sm">
              <div className="card-header d-flex justify-content-between align-items-center">
                <strong>Pedido #{selectedPedido.id_pedido}</strong>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedPedido(null)}>
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
              <div className="card-body">
                <p><strong>Cliente:</strong> {selectedPedido.cliente_nombre}</p>
                <p><strong>Sucursal:</strong> {selectedPedido.sucursal_nombre}</p>
                <p><strong>Mesa:</strong> {selectedPedido.id_mesa || 'N/A'}</p>
                <p><strong>Total:</strong> ${parseFloat(selectedPedido.total).toFixed(2)}</p>
                <h6 className="mt-3">Productos:</h6>
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cant.</th>
                      <th>Precio</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id_item}>
                        <td>{item.producto_nombre}</td>
                        <td>{item.cantidad}</td>
                        <td>${parseFloat(item.precio_unitario).toFixed(2)}</td>
                        <td>${(item.cantidad * parseFloat(item.precio_unitario)).toFixed(2)}</td>
                      </tr>
                    ))}
                    {items.length === 0 && (
                      <tr><td colSpan="4" className="text-center text-muted">Sin items</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pedidos;
