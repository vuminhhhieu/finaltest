const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send("API running..."));

app.use('/api/teachers', require('./routes/teachers.routes'));

module.exports = app;