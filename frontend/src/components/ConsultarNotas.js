import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { estudiantesAPI, notasAPI } from '../services/api';

function ConsultarNotas() {
  const { id } = useParams();
  const [estudiante, setEstudiante] = useState(null);
  const [notas, setNotas] = useState([]);
  const [promedio, setPromedio] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, [id]);

  const cargarDatos = async () => {
    try {
      const [estRes, notasRes] = await Promise.all([
        estudiantesAPI.getById(id),
        notasAPI.getByEstudiante(id)
      ]);
      
      console.log('Datos del estudiante:', estRes.data); // Para debug
      console.log('Notas del estudiante:', notasRes.data); // Para debug
      
      setEstudiante(estRes.data);
      setNotas(notasRes.data.notas || []);
      setPromedio(notasRes.data.promedio || 0);
    } catch (err) {
      console.error('Error cargando datos:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Cargando...</div>;
  if (!estudiante) return <div>Estudiante no encontrado</div>;

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Notas de {estudiante.nombre}</h2>
        <Link to="/" className="btn">Volver</Link>
      </div>

      <div className="card">
        <p><strong>Nombre:</strong> {estudiante.nombre}</p>
        <p><strong>CI:</strong> {estudiante.ci}</p>
        <p><strong>Email:</strong> {estudiante.email}</p>
        <p><strong>Promedio:</strong> {promedio}</p>
      </div>

      <div className="card">
        <h3>Materias y Notas</h3>
        {notas.length === 0 ? (
          <p>No hay notas registradas para este estudiante.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Materia</th>
                <th>Nota</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {notas.map(nota => (
                <tr key={nota.id}>
                  <td>{nota.materia_nombre}</td>
                  <td>{nota.nota}</td>
                  <td>{nota.nota >= 60 ? 'Aprobado' : 'Reprobado'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ConsultarNotas;