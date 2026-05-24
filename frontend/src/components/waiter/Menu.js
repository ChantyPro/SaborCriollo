import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const Menu = () => {
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);

  const fetchData = async () => {
    const [catRes, prodRes] = await Promise.all([
      API.get('/categorias'),
      API.get('/productos'),
    ]);
    const cats = (catRes.data.datos || []).filter((c) => c.activa);
    setCategorias(cats);
    setProductos(prodRes.data.datos || []);
    if (cats.length > 0) setSelectedCat(cats[0].id_categoria);
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = productos.filter(
    (p) => p.disponible && p.id_categoria === selectedCat
  );

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-book me-2"></i>Menú del Restaurante</h4>
      <div className="row">
        <div className="col-md-3">
          <div className="list-group shadow-sm">
            {categorias.map((cat) => (
              <button
                key={cat.id_categoria}
                className={`list-group-item list-group-item-action ${selectedCat === cat.id_categoria ? 'active' : ''}`}
                onClick={() => setSelectedCat(cat.id_categoria)}
              >
                {cat.nombre}
              </button>
            ))}
          </div>
        </div>
        <div className="col-md-9">
          <div className="row g-3">
            {filtered.length === 0 && (
              <div className="col-12">
                <p className="text-muted text-center">No hay productos en esta categoría</p>
              </div>
            )}
            {filtered.map((p) => (
              <div className="col-md-4" key={p.id_producto}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <h6 className="card-title">{p.nombre}</h6>
                    <p className="card-text text-muted small">{p.descripcion || ''}</p>
                    <h5 className="text-danger mb-0">${parseFloat(p.precio).toFixed(2)}</h5>
                    <span className="badge bg-info">{p.categoria_nombre}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
