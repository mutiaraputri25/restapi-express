const express = require('express');
const router = express.Router();
const db = require('./db');

// GET data
router.get('/mahasiswa', (req, res) => {
  db.query('SELECT * FROM mahasiswa', (err, results) => {
    if (err) {
      res.status(500).json(err);
    } else {
      res.json(results);
    }
  });
});

// POST data
router.post('/mahasiswa', (req, res) => {
  const { nama, nim } = req.body;

  db.query(
    'INSERT INTO mahasiswa (nama, nim) VALUES (?, ?)',
    [nama, nim],
    (err, result) => {
      if (err) {
        res.status(500).json(err);
      } else {
        res.json({
          message: 'Data berhasil ditambahkan',
          data: result
        });
      }
    }
  );
});

module.exports = router;