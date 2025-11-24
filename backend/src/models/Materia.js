const db = require('../database/config');

class Materia {
  static getAll() {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM materias ORDER BY nombre';
      db.query(query, (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  }
}

module.exports = Materia;