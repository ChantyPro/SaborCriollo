import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const initialForm = { nombre: '', descripcion: '', imagen_url: '', activa: true };

const Categorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const res = await API.get('/categorias');
    setCategorias(res.data.datos || []);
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
      if (editing) {
        await API.put(`/categorias/${editing}`, form);
      } else {
        await API.post('/categorias', form);
      }
      setForm(initialForm);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar');
    }
  };

  const handleEdit = (cat) => {
    setForm({ nombre: cat.nombre, descripcion: cat.descripcion || '', imagen_url: cat.imagen_url || '', activa: cat.activa });
    setEditing(cat.id_categoria);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta categoría?')) return;
    try {
      await API.delete(`/categorias/${id}`);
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
        <h4><i className="bi bi-tags me-2"></i>Categorías</h4>
        <button className="btn btn-danger" onClick={() => setShowForm(true)} disabled={showForm}>
          <i className="bi bi-plus-lg"></i> Nueva
        </button>
      </div>
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editing ? 'Editar' : 'Nueva'} Categoría</h5>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Nombre</label>
                  <input type="text" name="nombre" className="form-control" value={form.nombre} onChange={handleChange} required />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Descripción</label>
                  <input type="text" name="descripcion" className="form-control" value={form.descripcion} onChange={handleChange} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">URL Imagen</label>
                  <input type="text" name="imagen_url" className="form-control" value={form.imagen_url} onChange={handleChange} />
                </div>
                <div className="col-md-1 d-flex align-items-end">
                  <div className="form-check">
                    <input type="checkbox" name="activa" className="form-check-input" checked={form.activa} onChange={handleChange} id="catActiva" />
                    <label className="form-check-label" htmlFor="catActiva">Activa</label>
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
                <th>Descripción</th>
                <th>Activa</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categorias.length === 0 && (
                <tr><td colSpan="5" className="text-center text-muted py-3">No hay categorías registradas</td></tr>
              )}
              {categorias.map((cat) => (
                <tr key={cat.id_categoria}>
                  <td>{cat.id_categoria}</td>
                  <td>{cat.nombre}</td>
                  <td>{cat.descripcion || '-'}</td>
                  <td>{cat.activa ? <span className="badge bg-success">Sí</span> : <span className="badge bg-secondary">No</span>}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(cat)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(cat.id_categoria)}>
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

export default Categorias;
