const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sistema_notas',
  port: 3306
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Error conectando a la BD:', err);
    process.exit(1);
  }
  console.log('✅ Conectado a la Base de Datos MySQL');
});

module.exports = connection;