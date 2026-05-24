import React, { useEffect, useState } from 'react';
import API from '../../api/axios';

const Mesas = () => {
  const [mesas, setMesas] = useState([]);

  const fetchData = async () => {
    const res = await API.get('/mesas');
    setMesas(res.data.datos || []);
  };

  useEffect(() => { fetchData(); }, []);

  const toggleDisponible = async (mesa) => {
    try {
      await API.put(`/mesas/${mesa.id_mesa}`, { disponible: !mesa.disponible });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al actualizar');
    }
  };

  return (
    <div className="container-fluid py-4">
      <h4 className="mb-4"><i className="bi bi-grid me-2"></i>Estado de Mesas</h4>
      <div className="row g-3">
        {mesas.length === 0 && (
          <div className="col-12 text-center text-muted py-4">No hay mesas registradas</div>
        )}
        {mesas.map((m) => (
          <div className="col-md-3 col-lg-2" key={m.id_mesa}>
            <div
              className={`card shadow-sm text-center ${m.disponible ? 'border-success' : 'border-danger'}`}
              style={{ cursor: 'pointer' }}
              onClick={() => toggleDisponible(m)}
            >
              <div className="card-body">
                <i className={`bi bi-${m.disponible ? 'check-circle-fill text-success' : 'x-circle-fill text-danger'} fs-1`}></i>
                <h5 className="mt-2">Mesa #{m.numero}</h5>
                <p className="text-muted mb-0 small">{m.capacidad} pers.</p>
                <p className="mb-0 small">{m.sucursal_nombre}</p>
                <span className={`badge ${m.disponible ? 'bg-success' : 'bg-danger'} mt-2`}>
                  {m.disponible ? 'Disponible' : 'Ocupada'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mesas;
