const mongoose = require('mongoose');

const posSchema = new mongoose.Schema({
  name: String,
  code: String,
  description: String,
  isDeleted: { type: Boolean, default: false }
});

module.exports = mongoose.model('TeacherPosition', posSchema);