import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { estudiantesAPI, materiasAPI, notasAPI } from '../services/api';

function RegistrarNota() {
  const navigate = useNavigate();
  const [estudiantes, setEstudiantes] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [formData, setFormData] = useState({
    estudiante_id: '',
    materia_id: '',
    nota: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [estRes, matRes] = await Promise.all([
        estudiantesAPI.getAll(),
        materiasAPI.getAll()
      ]);
      setEstudiantes(estRes.data);
      setMaterias(matRes.data);
    } catch (err) {
      setError('Error al cargar datos');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await notasAPI.registrar({
        estudiante_id: parseInt(formData.estudiante_id),
        materia_id: parseInt(formData.materia_id),
        nota: parseFloat(formData.nota)
      });

      alert('Nota registrada');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Registrar Nota</h2>
        <Link to="/" className="btn">Volver</Link>
      </div>

      <div className="card">
        {error && <div className="alert">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Estudiante</label>
            <select
              className="form-control"
              name="estudiante_id"
              value={formData.estudiante_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar estudiante</option>
              {estudiantes.map(est => (
                <option key={est.id} value={est.id}>
                  {est.nombre} - {est.ci}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Materia</label>
            <select
              className="form-control"
              name="materia_id"
              value={formData.materia_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar materia</option>
              {materias.map(mat => (
                <option key={mat.id} value={mat.id}>
                  {mat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Nota (0-100)</label>
            <input
              type="number"
              className="form-control"
              name="nota"
              value={formData.nota}
              onChange={handleChange}
              min="0"
              max="100"
              step="0.01"
              required
            />
          </div>

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar Nota'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegistrarNota;