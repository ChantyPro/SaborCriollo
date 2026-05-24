import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const initialForm = { nombre: '', email: '', password: '', id_rol: '' };

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    const [userRes, rolesRes] = await Promise.all([
      API.get('/usuarios'),
      API.get('/roles'),
    ]);
    setUsuarios(userRes.data.datos || []);
    setRoles(rolesRes.data.datos || []);
  };

  useEffect(() => { fetchData(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, id_rol: parseInt(form.id_rol) };
      if (editing) {
        const updatePayload = { nombre: payload.nombre, email: payload.email, id_rol: payload.id_rol };
        if (payload.password) updatePayload.password = payload.password;
        await API.put(`/usuarios/${editing}`, updatePayload);
      } else {
        await API.post('/auth/register', { ...payload, password: payload.password });
      }
      setForm(initialForm);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al guardar');
    }
  };

  const handleEdit = (user) => {
    setForm({ nombre: user.nombre, email: user.email, password: '', id_rol: user.id_rol });
    setEditing(user.id_usuario);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return;
    try {
      await API.delete(`/usuarios/${id}`);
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
        <h4><i className="bi bi-people me-2"></i>Usuarios</h4>
        <button className="btn btn-danger" onClick={() => setShowForm(true)} disabled={showForm}>
          <i className="bi bi-plus-lg"></i> Nuevo
        </button>
      </div>
      {showForm && (
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">{editing ? 'Editar' : 'Nuevo'} Usuario</h5>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Nombre</label>
                  <input type="text" name="nombre" className="form-control" value={form.nombre} onChange={handleChange} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Email</label>
                  <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">{editing ? 'Nueva contraseña (dejar vacío para mantener)' : 'Contraseña'}</label>
                  <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} required={!editing} minLength={6} />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Rol</label>
                  <select name="id_rol" className="form-select" value={form.id_rol} onChange={handleChange} required>
                    <option value="">Seleccione...</option>
                    {roles.map(r => (
                      <option key={r.id_rol} value={r.id_rol}>{r.nombre}</option>
                    ))}
                  </select>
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
                <th>Email</th>
                <th>Rol</th>
                <th>Activo</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.length === 0 && (
                <tr><td colSpan="6" className="text-center text-muted py-3">No hay usuarios registrados</td></tr>
              )}
              {usuarios.map((u) => (
                <tr key={u.id_usuario}>
                  <td>{u.id_usuario}</td>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td><span className="badge bg-info">{u.rol_nombre}</span></td>
                  <td>{u.activo ? <span className="badge bg-success">Sí</span> : <span className="badge bg-secondary">No</span>}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(u)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id_usuario)}>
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

export default Usuarios;
