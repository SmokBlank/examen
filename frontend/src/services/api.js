import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const estudiantesAPI = {
  getAll: () => api.get('/estudiantes'),
  getById: (id) => api.get(`/estudiantes/${id}`),
};

export const materiasAPI = {
  getAll: () => api.get('/materias'),
};

export const notasAPI = {
  registrar: (notaData) => api.post('/notas', notaData),
  getByEstudiante: (id) => api.get(`/notas/estudiante/${id}`),
};