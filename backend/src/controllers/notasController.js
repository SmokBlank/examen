const db = require('../database/config');

exports.getNotasByEstudiante = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Obtener notas con nombres de materias
    const notasQuery = `
      SELECT n.*, m.nombre as materia_nombre 
      FROM notas n 
      JOIN materias m ON n.materia_id = m.id 
      WHERE n.estudiante_id = ?
      ORDER BY m.nombre
    `;
    
    // Obtener promedio
    const promedioQuery = 'SELECT AVG(nota) as promedio FROM notas WHERE estudiante_id = ?';

    db.query(notasQuery, [id], (err, notasResults) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      db.query(promedioQuery, [id], (err, promedioResults) => {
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
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};