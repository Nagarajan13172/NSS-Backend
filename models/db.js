const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./nss.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS colleges (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      college_name TEXT,
      nss_units INTEGER,
      unit_number TEXT,
      principal_name TEXT,
      principal_mobile TEXT,
      excel_file TEXT
    )
  `);
});

module.exports = db;
