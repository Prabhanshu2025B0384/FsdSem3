const mongoose = require('mongoose');
const Student = require('../models/Student');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function createStudent(req, res) {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;
    const student = await Student.create({ name, email, age, course, enrollmentDate });

    res.status(201).json({
      message: 'Student record created.',
      student
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: `A student with email "${req.body.email}" already exists.`
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(' ') });
    }
    res.status(500).json({ error: 'Server error while creating student.' });
  }
}

async function getAllStudents(req, res) {
  try {
    const filter = {};

    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: 'Query parameter "minAge" must be a number.' });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    res.status(200).json({ count: students.length, students });
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching students.' });
  }
}

async function getStudentById(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: `Invalid student ID: "${id}".` });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching student.' });
  }
}

async function updateStudent(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: `Invalid student ID: "${id}".` });
    }

    const updates = {};
    const fields = ['name', 'email', 'age', 'course', 'enrollmentDate'];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        error: 'Provide at least one field to update (name, email, age, course, enrollmentDate).'
      });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }

    res.status(200).json({
      message: 'Student record updated.',
      student: updatedStudent
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error: `Email "${req.body.email}" is already in use by another student.`
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: messages.join(' ') });
    }
    res.status(500).json({ error: 'Server error while updating student.' });
  }
}

async function deleteStudent(req, res) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: `Invalid student ID: "${id}".` });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }

    res.status(200).json({
      message: 'Student record deleted.',
      student: deletedStudent
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error while deleting student.' });
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
