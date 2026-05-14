const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");

const app = express();
const PORT = 3000;

/*
|--------------------------------------------------------------------------
| Middleware
|--------------------------------------------------------------------------
*/

app.use(express.json());
app.use(express.static("public"));

/*
|--------------------------------------------------------------------------
| Database Connection
|--------------------------------------------------------------------------
*/

const db = new sqlite3.Database("./restaurant.db");

/*
|--------------------------------------------------------------------------
| Database Setup
|--------------------------------------------------------------------------
*/

const setupSql = fs.readFileSync(
  "./sql/legacy_setup.sql",
  "utf8"
);

db.exec(setupSql);

/*
|--------------------------------------------------------------------------
| Routes / APIs
|--------------------------------------------------------------------------
*/

// Health check route
app.get("/", (req, res) => {
  res.send("Restaurant system running");
});

// Create booking
app.post("/bookings", (req, res) => {

  const {
    customer_name,
    phone,
    party_size
  } = req.body;

  const query = `
    INSERT INTO bookings
    (customer_name, phone, party_size)
    VALUES (?, ?, ?)
  `;

  db.run(
    query,
    [customer_name, phone, party_size],
    (err) => {

      if (err) {
        return res.status(500).send("Failed to save booking");
      }

      res.send("Booking created");

    }
  );

});

// Get all bookings
app.get("/bookings", (req, res) => {

  const query = `
    SELECT *
    FROM bookings
    ORDER BY booking_id DESC
  `;

  db.all(query, [], (err, rows) => {

    if (err) {
      return res.status(500).send("Failed to fetch bookings");
    }

    res.json(rows);

  });

});

/*
|--------------------------------------------------------------------------
| Server Start
|--------------------------------------------------------------------------
*/

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});