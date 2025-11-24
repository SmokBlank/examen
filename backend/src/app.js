const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Conexión a la base de datos
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sistema_notas'
});

connection.connect((err) => {
  if (err) {
    console.error('Error conectando a la BD:', err);
  } else {
    console.log('✅ Conectado a la Base de Datos MySQL');
  }
});

app.use(cors());
app.use(express.json());

// RUTAS REALES que consultan la base de datos

// Obtener todos los estudiantes
app.get('/api/estudiantes', (req, res) => {
  const query = 'SELECT * FROM estudiantes ORDER BY nombre';
  connection.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Obtener estudiante por ID
app.get('/api/estudiantes/:id', (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM estudiantes WHERE id = ?';
  
  connection.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    res.json(results[0]); // Devuelve el estudiante REAL
  });
});

// Obtener todas las materias
app.get('/api/materias', (req, res) => {
  const query = 'SELECT * FROM materias ORDER BY nombre';
  connection.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Obtener notas por estudiante
app.get('/api/notas/estudiante/:id', (req, res) => {
  const { id } = req.params;
  
  const notasQuery = `
    SELECT n.*, m.nombre as materia_nombre 
    FROM notas n 
    JOIN materias m ON n.materia_id = m.id 
    WHERE n.estudiante_id = ?
    ORDER BY m.nombre
  `;
  
  const promedioQuery = 'SELECT AVG(nota) as promedio FROM notas WHERE estudiante_id = ?';

  connection.query(notasQuery, [id], (err, notasResults) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    connection.query(promedioQuery, [id], (err, promedioResults) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const promedio = promedioResults[0].promedio ? parseFloat(promedioResults[0].promedio).toFixed(2) : 0;
      
      res.json({
        notas: notasResults,
        promedio: promedio
      });
    });
  });
});

// Registrar nueva nota
app.post('/api/notas', (req, res) => {
  const { estudiante_id, materia_id, nota } = req.body;
  
  if (!estudiante_id || !materia_id || nota === undefined) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }

  if (nota < 0 || nota > 100) {
    return res.status(400).json({ error: 'La nota debe estar entre 0 y 100' });
  }

  const query = 'INSERT INTO notas (estudiante_id, materia_id, nota) VALUES (?, ?, ?)';
  
  connection.query(query, [estudiante_id, materia_id, parseFloat(nota)], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'El estudiante ya tiene nota en esta materia' });
      }
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({ 
      message: 'Nota registrada exitosamente', 
      id: results.insertId 
    });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend en http://localhost:${PORT}`);
  console.log(`📚 API estudiantes: http://localhost:${PORT}/api/estudiantes`);
});