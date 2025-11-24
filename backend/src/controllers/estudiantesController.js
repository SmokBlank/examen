const db = require('../database/config');

exports.getAllEstudiantes = async (req, res) => {
  try {
    const query = 'SELECT * FROM estudiantes ORDER BY nombre';
    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(results);
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getEstudianteById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM estudiantes WHERE id = ?';
    
    db.query(query, [id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Estudiante no encontrado' });
      }
      res.json(results[0]); // Devuelve el primer resultado (el estudiante real)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};