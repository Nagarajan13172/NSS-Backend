const db = require('../models/db');
const path = require('path');

exports.registerCollege = (req, res) => {
  const {
    college_name,
    nss_units,
    unit_number,
    principal_name,
    principal_mobile
  } = req.body;

  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: 'Excel file is required' });
  }

  db.run(
    `INSERT INTO colleges 
      (college_name, nss_units, unit_number, principal_name, principal_mobile, excel_file) 
      VALUES (?, ?, ?, ?, ?, ?)`,
    [college_name, nss_units, unit_number, principal_name, principal_mobile, file.filename],
    function (err) {
      if (err) {
        console.error(err.message);
        return res.status(500).json({ error: 'Failed to register college' });
      }
      res.status(200).json({ message: 'Registered successfully', id: this.lastID });
    }
  );
};

exports.downloadTemplate = (req, res) => {
  const templatePath = path.join(__dirname, '..', 'templates', 'registration_template.xlsx');
  res.download(templatePath, 'registration_template.xlsx');
};

exports.getAllColleges = (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || auth !== 'Bearer admin-access-token') {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  db.all('SELECT * FROM colleges', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};


exports.adminLogin = (req, res) => {
  const { username, password } = req.body;

  // Simple hardcoded login — make secure later
  if (username === 'admin' && password === 'secret123') {
    return res.json({ token: 'admin-access-token' });
  } else {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
};


