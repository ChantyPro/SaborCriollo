import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const NuevoPedido = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  const [selectedCat, setSelectedCat] = useState('');
  const [selectedSucursal, setSelectedSucursal] = useState('');
  const [selectedMesa, setSelectedMesa] = useState('');
  const [selectedCliente, setSelectedCliente] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [prodRes, catRes, sucRes, mesasRes, userRes] = await Promise.all([
        API.get('/productos'),
        API.get('/categorias'),
        API.get('/sucursales'),
        API.get('/mesas'),
        API.get('/usuarios'),
      ]);
      setProductos(prodRes.data.datos || []);
      setCategorias(catRes.data.datos || []);
      setSucursales(sucRes.data.datos || []);
      setMesas(mesasRes.data.datos || []);
      setUsuarios(userRes.data.datos || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const productosFiltrados = productos.filter(
    (p) => p.disponible && (!selectedCat || p.id_categoria === parseInt(selectedCat))
  );

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id_producto === producto.id_producto);
      if (existente) {
        return prev.map((item) =>
          item.id_producto === producto.id_producto
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id_producto: producto.id_producto,
          nombre: producto.nombre,
          precio_unitario: parseFloat(producto.precio),
          cantidad: 1,
        },
      ];
    });
    setError('');
  };

  const cambiarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id_producto === id
            ? { ...item, cantidad: Math.max(1, item.cantidad + delta) }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id_producto !== id));
  };

  const totalCarrito = carrito.reduce(
    (sum, item) => sum + item.cantidad * item.precio_unitario,
    0
  );

  const handleSubmit = async () => {
    if (!selectedSucursal || carrito.length === 0) {
      setError('Selecciona una sucursal y agrega productos al pedido');
      return;
    }
    if (!selectedCliente) {
      setError('Selecciona un cliente para el pedido');
      return;
    }
    setError('');
    setSuccess('');
    try {
      const pedidoRes = await API.post('/pedidos', {
        id_usuario_cliente: parseInt(selectedCliente),
        id_sucursal: parseInt(selectedSucursal),
        id_mesa: selectedMesa ? parseInt(selectedMesa) : null,
        tipo_entrega: 'local',
        total: totalCarrito,
      });
      const pedidoId = pedidoRes.data.datos.id_pedido;
      for (const item of carrito) {
        await API.post('/pedido-items', {
          id_pedido: pedidoId,
          id_producto: item.id_producto,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario,
        });
      }
      setSuccess(`Pedido #${pedidoId} creado exitosamente`);
      setCarrito([]);
      setSelectedMesa('');
      setSelectedCliente('');
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al crear pedido');
    }
  };

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-plus-circle me-2"></i>Nuevo Pedido</h4>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="row g-2 mb-3">
                <div className="col-md-4">
                  <label className="form-label">Sucursal</label>
                  <select className="form-select" value={selectedSucursal} onChange={(e) => setSelectedSucursal(e.target.value)}>
                    <option value="">Seleccione...</option>
                    {sucursales.map((s) => (
                      <option key={s.id_sucursal} value={s.id_sucursal}>{s.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Mesa (opcional)</label>
                  <select className="form-select" value={selectedMesa} onChange={(e) => setSelectedMesa(e.target.value)}>
                    <option value="">Sin mesa...</option>
                    {mesas.filter((m) => m.disponible && (!selectedSucursal || m.id_sucursal === parseInt(selectedSucursal))).map((m) => (
                      <option key={m.id_mesa} value={m.id_mesa}>Mesa #{m.numero} ({m.capacidad} pers)</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Cliente</label>
                  <select className="form-select" value={selectedCliente} onChange={(e) => setSelectedCliente(e.target.value)}>
                    <option value="">Seleccione...</option>
                    {usuarios.map((u) => (
                      <option key={u.id_usuario} value={u.id_usuario}>{u.nombre} ({u.rol_nombre})</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Filtrar por categoría</label>
                <select className="form-select" value={selectedCat} onChange={(e) => setSelectedCat(e.target.value)}>
                  <option value="">Todas</option>
                  {categorias.filter(c => c.activa).map((cat) => (
                    <option key={cat.id_categoria} value={cat.id_categoria}>{cat.nombre}</option>
                  ))}
                </select>
              </div>
              <div className="row g-2" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {productosFiltrados.map((p) => (
                  <div className="col-md-4" key={p.id_producto}>
                    <div className="card h-100" style={{ cursor: 'pointer' }} onClick={() => agregarAlCarrito(p)}>
                      <div className="card-body p-3">
                        <h6 className="mb-1">{p.nombre}</h6>
                        <p className="text-muted small mb-1">{p.descripcion || ''}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <strong className="text-danger">${parseFloat(p.precio).toFixed(2)}</strong>
                          <span className="badge bg-info">{p.categoria_nombre}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              <strong>Carrito ({carrito.length} items)</strong>
            </div>
            <div className="card-body p-0">
              {carrito.length === 0 && (
                <p className="text-muted text-center p-3 mb-0">Selecciona productos del menú</p>
              )}
              <ul className="list-group list-group-flush">
                {carrito.map((item) => (
                  <li key={item.id_producto} className="list-group-item d-flex justify-content-between align-items-center">
                    <div className="flex-grow-1">
                      <small className="d-block">{item.nombre}</small>
                      <small className="text-muted">${item.precio_unitario.toFixed(2)}</small>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => cambiarCantidad(item.id_producto, -1)}>-</button>
                      <span>{item.cantidad}</span>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => cambiarCantidad(item.id_producto, 1)}>+</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => eliminarDelCarrito(item.id_producto)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {carrito.length > 0 && (
              <div className="card-footer">
                <div className="d-flex justify-content-between mb-2">
                  <strong>Total:</strong>
                  <strong className="text-danger">${totalCarrito.toFixed(2)}</strong>
                </div>
                <button className="btn btn-danger w-100" onClick={handleSubmit}>
                  <i className="bi bi-check-lg me-1"></i>Confirmar Pedido
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NuevoPedido;
