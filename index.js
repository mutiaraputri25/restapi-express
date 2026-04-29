const express = require('express');
const app = express();
const db = require('./db');

app.use(express.json());

/* =========================
   GET DATA
========================= */
app.get('/mahasiswa', (req, res) => {
  const sql = "SELECT * FROM mahasiswa";

  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json(result);
    }
  });
});

/* =========================
   POST DATA
========================= */
app.post('/mahasiswa', (req, res) => {
  const { nama, nim } = req.body;

  const sql = "INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)";
  db.query(sql, [nama, nim], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json({ message: "Data berhasil ditambahkan" });
    }
  });
});

/* =========================
   SERVER
========================= */
app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});