const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'apiuser2',
  password: '123456',
  database: 'db_kampus',
  port: 3307   // ← WAJIB ADA INI
});

db.connect((err) => {
  if (err) {
    console.error('Koneksi gagal:', err);
  } else {
    console.log('Database terkoneksi');
  }
});

module.exports = db;