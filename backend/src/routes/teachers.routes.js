const express = require('express');
const router = express.Router();
const Teacher = require('../models/teacher.model');

// GET: danh sách giáo viên
router.get('/', async (req, res) => {
  const teachers = await Teacher.find({ isDeleted: false })
    .populate('userId')
    .populate('teacherPositions');
  res.json(teachers);
});

// POST: tạo giáo viên
router.post('/', async (req, res) => {
  try {
    const newTeacher = new Teacher(req.body);
    await newTeacher.save();
    res.status(201).json(newTeacher);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;