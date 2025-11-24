const db = require('../database/config');

class Nota {
  static create(notaData) {
    return new Promise((resolve, reject) => {
      const { estudiante_id, materia_id, nota } = notaData;
      const query = 'INSERT INTO notas (estudiante_id, materia_id, nota) VALUES (?, ?, ?)';
      
      db.query(query, [estudiante_id, materia_id, nota], (err, results) => {
        if (err) {
          // Si es error de duplicado
          if (err.code === 'ER_DUP_ENTRY') {
            reject(new Error('El estudiante ya tiene nota en esta materia'));
          } else {
            reject(err);
          }
        }
        resolve(results);
      });
    });
  }

  static getByEstudiante(estudiante_id) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT n.*, m.nombre as materia_nombre 
        FROM notas n 
        JOIN materias m ON n.materia_id = m.id 
        WHERE n.estudiante_id = ?
        ORDER BY m.nombre
      `;
      db.query(query, [estudiante_id], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static getPromedio(estudiante_id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT AVG(nota) as promedio FROM notas WHERE estudiante_id = ?';
      db.query(query, [estudiante_id], (err, results) => {
        if (err) reject(err);
        resolve(results[0].promedio || 0);
      });
    });
  }
}

module.exports = Nota;