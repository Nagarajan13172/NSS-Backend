const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const collegeController = require('../controllers/collegeController');

const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    cb(null, `college_${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

router.post('/register', upload.single('excel'), collegeController.registerCollege);
router.get('/template', collegeController.downloadTemplate);
router.get('/all', collegeController.getAllColleges);
router.post('/admin/login', collegeController.adminLogin);



module.exports = router;
