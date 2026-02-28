const express = require('express');
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { validateStudent, validateStudentUpdate, checkValidation } = require('../middleware/validation');
const { protect, authorize } = require('../middleware/auth');

// Create a new student
router.post('/', validateStudent, checkValidation, createStudent);

// Get all students
router.get('/', getAllStudents);

// Get student by ID
router.get('/:id', getStudentById);

// Update student by ID (requires authentication and authorization)
router.put('/:id', (req, res, next) => {
  console.log('[UPDATE ROUTE] Update request received');
  console.log('[UPDATE ROUTE] Request details:', {
    studentId: req.params.id,
    method: req.method,
    path: req.path,
    url: req.url,
    headers: {
      'content-type': req.headers['content-type'],
      'authorization': req.headers['authorization'] ? 'Present' : 'Missing'
    },
    timestamp: new Date().toISOString()
  });
  
  // Check if body exists and log it
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('[UPDATE ROUTE] Request body:', JSON.stringify(req.body, null, 2));
  } else {
    console.log('[UPDATE ROUTE] WARNING: Request body is empty or undefined');
    console.log('[UPDATE ROUTE] Raw body type:', typeof req.body);
    console.log('[UPDATE ROUTE] Content-Type header:', req.headers['content-type']);
  }
  
  next();
}, protect, authorize, validateStudentUpdate, checkValidation, updateStudent);

// Delete student by ID
router.delete('/:id', deleteStudent);

module.exports = router;
