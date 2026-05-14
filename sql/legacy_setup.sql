DROP TABLE IF EXISTS bookings;

CREATE TABLE bookings (
  booking_id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT,
  phone TEXT,
  party_size INTEGER
);