import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const initialForm = { numero: '', capacidad: '', id_sucursal: '', disponible: true };

const Mesas = () => {
  const [mesas, setMesas] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const [mesasRes, sucRes] = await Promise.all([
      API.get('/mesas'),
      API.get('/sucursales'),
    ]);
    setMesas(mesasRes.data.datos || []);
    setSucursales(sucRes.data.datos || []);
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
      const payload = { ...form, numero: parseInt(form.numero), capacidad: parseInt(form.capacidad), id_sucursal: parseInt(form.id_sucursal) };
      if (editing) {
        await API.put(`/mesas/${editing}`, payload);
      } else {
        await API.post('/mesas', payload);
      }
      setForm(initialForm);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar');
    }
  };

  const handleEdit = (mesa) => {
    setForm({ numero: mesa.numero, capacidad: mesa.capacidad, id_sucursal: mesa.id_sucursal, disponible: mesa.disponible });
    setEditing(mesa.id_mesa);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta mesa?')) return;
    try {
      await API.delete(`/mesas/${id}`);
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
        <h4><i className="bi bi-grid me-2"></i>Mesas</h4>
        <button className="btn btn-danger" onClick={() => setShowForm(true)} disabled={showForm}>
          <i className="bi bi-plus-lg"></i> Nueva
        </button>
      </div>
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editing ? 'Editar' : 'Nueva'} Mesa</h5>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Número</label>
                  <input type="number" name="numero" className="form-control" value={form.numero} onChange={handleChange} required />
                </div>
                <div className="col-md-2">
                  <label className="form-label">Capacidad</label>
                  <input type="number" name="capacidad" className="form-control" value={form.capacidad} onChange={handleChange} required />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Sucursal</label>
                  <select name="id_sucursal" className="form-select" value={form.id_sucursal} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    {sucursales.filter(s => s.disponible).map(s => (
                      <option key={s.id_sucursal} value={s.id_sucursal}>{s.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3 d-flex align-items-end">
                  <div className="form-check">
                    <input type="checkbox" name="disponible" className="form-check-input" checked={form.disponible} onChange={handleChange} id="mesaDisp" />
                    <label className="form-check-label" htmlFor="mesaDisp">Disponible</label>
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
                <th>Número</th>
                <th>Capacidad</th>
                <th>Sucursal</th>
                <th>Disponible</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {mesas.length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted py-3">No hay mesas registradas</td></tr>
              )}
              {mesas.map((m) => (
                <tr key={m.id_mesa}>
                  <td>{m.id_mesa}</td>
                  <td>{m.numero}</td>
                  <td>{m.capacidad} pers.</td>
                  <td>{m.sucursal_nombre || '-'}</td>
                  <td>{m.disponible ? <span className="badge bg-success">Sí</span> : <span className="badge bg-secondary">No</span>}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(m)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m.id_mesa)}>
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

export default Mesas;
