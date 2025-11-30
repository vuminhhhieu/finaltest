const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
  code: String,
  startDate: Date,
  endDate: Date,
  teacherPositions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'TeacherPosition' }]
});

module.exports = mongoose.model('Teacher', teacherSchema);