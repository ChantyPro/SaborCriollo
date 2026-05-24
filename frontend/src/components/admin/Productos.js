import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const initialForm = { nombre: '', descripcion: '', precio: '', id_categoria: '', disponible: true };

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const [prodRes, catRes] = await Promise.all([
      API.get('/productos'),
      API.get('/categorias'),
    ]);
    setProductos(prodRes.data.datos || []);
    setCategorias(catRes.data.datos || []);
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, precio: parseFloat(form.precio), id_categoria: parseInt(form.id_categoria) };
      if (editing) {
        await API.put(`/productos/${editing}`, payload);
      } else {
        await API.post('/productos', payload);
      }
      setForm(initialForm);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar');
    }
  };

  const handleEdit = (prod) => {
    setForm({
      nombre: prod.nombre,
      descripcion: prod.descripcion || '',
      precio: prod.precio,
      id_categoria: prod.id_categoria,
      disponible: prod.disponible,
    });
    setEditing(prod.id_producto);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await API.delete(`/productos/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al eliminar');
    }
  };

  const handleCancel = () => {
    setForm(initialForm);
    setEditing(null);
    setShowForm(false);
    setError('');
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4><i className="bi bi-basket me-2"></i>Productos</h4>
        <button className="btn btn-danger" onClick={() => setShowForm(true)} disabled={showForm}>
          <i className="bi bi-plus-lg"></i> Nuevo
        </button>
      </div>
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editing ? 'Editar' : 'Nuevo'} Producto</h5>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Nombre</label>
                  <input type="text" name="nombre" className="form-control" value={form.nombre} onChange={handleChange} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Descripción</label>
                  <input type="text" name="descripcion" className="form-control" value={form.descripcion} onChange={handleChange} />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Precio</label>
                  <input type="number" step="0.01" name="precio" className="form-control" value={form.precio} onChange={handleChange} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Categoría</label>
                  <select name="id_categoria" className="form-select" value={form.id_categoria} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    {categorias.filter(c => c.activa).map(c => (
                      <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <div className="form-check">
                    <input type="checkbox" name="disponible" className="form-check-input" checked={form.disponible} onChange={handleChange} id="prodDisp" />
                    <label className="form-check-label" htmlFor="prodDisp">Disponible</label>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <button type="submit" className="btn btn-danger me-2">{editing ? 'Actualizar' : 'Crear'}</button>
                <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="card shadow-sm">
        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Disponible</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted py-3">No hay productos registrados</td></tr>
              )}
              {productos.map((p) => (
                <tr key={p.id_producto}>
                  <td>{p.id_producto}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria_nombre}</td>
                  <td>${parseFloat(p.precio).toFixed(2)}</td>
                  <td>{p.disponible ? <span className="badge bg-success">Sí</span> : <span className="badge bg-secondary">No</span>}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(p)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id_producto)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Productos;
