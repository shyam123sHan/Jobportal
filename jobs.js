const express = require("express");
const router = express.Router();
const db = require("../db"); 

router.get("/", (req, res) => {
  const sql = "SELECT * FROM jobs ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


router.post("/", (req, res) => {
  const { company, role, status } = req.body;
  const sql = "INSERT INTO jobs (company, role, status) VALUES (?, ?, ?)";
  db.query(sql, [company, role, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, company, role, status });
  });
});


router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const sql = "DELETE FROM jobs WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json({ message: "Job deleted permanently", id });
  });
});

module.exports = router;

