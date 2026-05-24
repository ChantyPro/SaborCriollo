import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const initialForm = { nombre: '', direccion: '', telefono: '', disponible: true };

const Sucursales = () => {
  const [sucursales, setSucursales] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const res = await API.get('/sucursales');
    setSucursales(res.data.datos || []);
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
        await API.put(`/sucursales/${editing}`, form);
      } else {
        await API.post('/sucursales', form);
      }
      setForm(initialForm);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar');
    }
  };

  const handleEdit = (suc) => {
    setForm({ nombre: suc.nombre, direccion: suc.direccion || '', telefono: suc.telefono || '', disponible: suc.disponible });
    setEditing(suc.id_sucursal);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta sucursal?')) return;
    try {
      await API.delete(`/sucursales/${id}`);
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
        <h4><i className="bi bi-geo-alt me-2"></i>Sucursales</h4>
        <button className="btn btn-danger" onClick={() => setShowForm(true)} disabled={showForm}>
          <i className="bi bi-plus-lg"></i> Nueva
        </button>
      </div>
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editing ? 'Editar' : 'Nueva'} Sucursal</h5>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Nombre</label>
                  <input type="text" name="nombre" className="form-control" value={form.nombre} onChange={handleChange} required />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Dirección</label>
                  <input type="text" name="direccion" className="form-control" value={form.direccion} onChange={handleChange} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Teléfono</label>
                  <input type="text" name="telefono" className="form-control" value={form.telefono} onChange={handleChange} />
                </div>
                <div className="col-md-2 d-flex align-items-end">
                  <div className="form-check">
                    <input type="checkbox" name="disponible" className="form-check-input" checked={form.disponible} onChange={handleChange} id="sucDisp" />
                    <label className="form-check-label" htmlFor="sucDisp">Disponible</label>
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
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Disponible</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sucursales.length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted py-3">No hay sucursales registradas</td></tr>
              )}
              {sucursales.map((s) => (
                <tr key={s.id_sucursal}>
                  <td>{s.id_sucursal}</td>
                  <td>{s.nombre}</td>
                  <td>{s.direccion || '-'}</td>
                  <td>{s.telefono || '-'}</td>
                  <td>{s.disponible ? <span className="badge bg-success">Sí</span> : <span className="badge bg-secondary">No</span>}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(s)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s.id_sucursal)}>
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

export default Sucursales;
