const Student = require('../models/Student');

// Create a new student
const createStudent = async (req, res, next) => {
  try {
    const student = new Student(req.body);
    const savedStudent = await student.save();
    
    res.status(201).json({
      success: true,
      data: savedStudent
    });
  } catch (error) {
    // Handle duplicate email error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: {
          message: 'Email already exists',
          field: 'email'
        }
      });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          errors
        }
      });
    }
    
    next(error);
  }
};

// Get all students
const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: students,
      count: students.length
    });
  } catch (error) {
    next(error);
  }
};

// Get student by ID
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Student not found'
        }
      });
    }
    
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid student ID format'
        }
      });
    }
    
    next(error);
  }
};

// Update student by ID
const updateStudent = async (req, res, next) => {
  console.log('[UPDATE CONTROLLER] Update student function called');
  console.log('[UPDATE CONTROLLER] Student ID to update:', req.params.id);
  console.log('[UPDATE CONTROLLER] Update data:', JSON.stringify(req.body, null, 2));
  console.log('[UPDATE CONTROLLER] Authenticated student:', {
    id: req.student._id,
    email: req.student.email,
    name: req.student.name
  });
  
  try {
    console.log('[UPDATE CONTROLLER] Attempting to update student in database...');
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!student) {
      console.log('[UPDATE CONTROLLER] Student not found with ID:', req.params.id);
      return res.status(404).json({
        success: false,
        error: {
          message: 'Student not found'
        }
      });
    }
    
    console.log('[UPDATE CONTROLLER] Student updated successfully:', {
      id: student._id,
      name: student.name,
      email: student.email,
      age: student.age,
      grade: student.grade,
      updatedAt: student.updatedAt
    });
    
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    console.log('[UPDATE CONTROLLER] Error occurred:', error.name, error.message);
    
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      console.log('[UPDATE CONTROLLER] Invalid ObjectId format error');
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid student ID format'
        }
      });
    }
    
    // Handle duplicate email error
    if (error.code === 11000) {
      console.log('[UPDATE CONTROLLER] Duplicate email error');
      return res.status(409).json({
        success: false,
        error: {
          message: 'Email already exists',
          field: 'email'
        }
      });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      console.log('[UPDATE CONTROLLER] Validation error:', error.errors);
      const errors = Object.values(error.errors).map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          errors
        }
      });
    }
    
    console.log('[UPDATE CONTROLLER] Unhandled error, passing to error handler');
    next(error);
  }
};

// Delete student by ID
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Student not found'
        }
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        message: 'Student deleted successfully',
        student
      }
    });
  } catch (error) {
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid student ID format'
        }
      });
    }
    
    next(error);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
};
