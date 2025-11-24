const db = require('../database/config');

class Estudiante {
  static getAll() {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM estudiantes ORDER BY nombre';
      db.query(query, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }

  static getById(id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM estudiantes WHERE id = ?';
      db.query(query, [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  }
}

module.exports = Estudiante;