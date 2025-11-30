const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phoneNumber: String,
  address: String,
  identity: String,
  dob: Date,
  isDeleted: { type: Boolean, default: false },
  role: { type: String, enum: ['STUDENT','TEACHER','ADMIN'], default: 'TEACHER' },
  passwordHash: String
});

module.exports = mongoose.model('User', userSchema);