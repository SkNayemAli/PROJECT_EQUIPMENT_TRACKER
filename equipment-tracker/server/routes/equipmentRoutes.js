const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all
router.get("/", (req, res) => {
  db.all("SELECT * FROM equipment", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// ADD
router.post("/", (req, res) => {
  const { name, type, status, lastCleaned } = req.body;
  db.run(
    "INSERT INTO equipment (name, type, status, lastCleaned) VALUES (?, ?, ?, ?)",
    [name, type, status, lastCleaned],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// UPDATE
router.put("/:id", (req, res) => {
  const { name, type, status, lastCleaned } = req.body;
  db.run(
    "UPDATE equipment SET name=?, type=?, status=?, lastCleaned=? WHERE id=?",
    [name, type, status, lastCleaned, req.params.id],
    () => res.json({ message: "Updated" })
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM equipment WHERE id=?", req.params.id, () =>
    res.json({ message: "Deleted" })
  );
});

module.exports = router;
