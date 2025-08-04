const express = require('express');
const cors = require('cors');
const collegeRoutes = require('./routes/collegeRoutes');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));
app.use('/templates', express.static('templates'));

app.use('/api/college', collegeRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
