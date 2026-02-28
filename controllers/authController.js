const Student = require('../models/Student');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// Login student
const loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate email and password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Please provide email and password'
        }
      });
    }

    // Check for student and include password field
    const student = await Student.findOne({ email }).select('+password');

    if (!student) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Invalid credentials'
        }
      });
    }

    // Check if password matches
    const isMatch = await student.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: {
          message: 'Invalid credentials'
        }
      });
    }

    // Create token
    const token = generateToken(student._id);

    res.status(200).json({
      success: true,
      data: {
        token,
        student: {
          _id: student._id,
          name: student.name,
          email: student.email,
          age: student.age,
          grade: student.grade
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// Get current logged in student
const getMe = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student.id);

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  loginStudent,
  getMe
};
