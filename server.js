const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.static("public"));

app.use(express.json());

const db = new sqlite3.Database("./messages.db");

db.run(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT
  )
`);

app.post("/api/messages", (req, res) => {

  const message = req.body.message;

  db.run(
    "INSERT INTO messages (text) VALUES (?)",
    [message],
    (err) => {

      if (err) {
        res.status(500).send("Database error");
        return;
      }

      res.send("Message saved");
    }
  );

});

app.get("/api/messages", (req, res) => {

  db.all("SELECT * FROM messages", [], (err, rows) => {

    if (err) {
      res.status(500).send("Database error");
      return;
    }

    res.json(rows);

  });

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});