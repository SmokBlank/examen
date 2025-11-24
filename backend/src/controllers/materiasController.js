const db = require('../database/config');

exports.getAllMaterias = async (req, res) => {
  try {
    const query = 'SELECT * FROM materias ORDER BY nombre';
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