const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  console.log('[AUTH PROTECT] Starting authentication check for update request');
  let token;

  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
    console.log('[AUTH PROTECT] Token found in Authorization header');
  } else {
    console.log('[AUTH PROTECT] No token found in Authorization header');
  }

  // Make sure token exists
  if (!token) {
    console.log('[AUTH PROTECT] Authentication failed: No token provided');
    return res.status(401).json({
      success: false,
      error: {
        message: 'Not authorized to access this route'
      }
    });
  }

  try {
    console.log('[AUTH PROTECT] Verifying JWT token...');
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('[AUTH PROTECT] Token verified successfully. Student ID:', decoded.id);

    // Get student from token
    console.log('[AUTH PROTECT] Fetching student from database...');
    req.student = await Student.findById(decoded.id);

    if (!req.student) {
      console.log('[AUTH PROTECT] Authentication failed: Student not found in database');
      return res.status(401).json({
        success: false,
        error: {
          message: 'Student not found'
        }
      });
    }

    console.log('[AUTH PROTECT] Authentication successful. Student:', {
      id: req.student._id,
      email: req.student.email,
      name: req.student.name
    });
    next();
  } catch (error) {
    console.log('[AUTH PROTECT] Authentication failed:', error.message);
    return res.status(401).json({
      success: false,
      error: {
        message: 'Not authorized to access this route'
      }
    });
  }
};

// Authorize - ensure student can only update their own record
const authorize = (req, res, next) => {
  console.log('[AUTH AUTHORIZE] Starting authorization check for update');
  console.log('[AUTH AUTHORIZE] Requested student ID:', req.params.id);
  console.log('[AUTH AUTHORIZE] Authenticated student ID:', req.student._id.toString());
  
  // Check if the student ID in the token matches the student ID in the route params
  if (req.student._id.toString() !== req.params.id) {
    console.log('[AUTH AUTHORIZE] Authorization failed: Student IDs do not match');
    console.log('[AUTH AUTHORIZE] Requested ID:', req.params.id, 'Authenticated ID:', req.student._id.toString());
    return res.status(403).json({
      success: false,
      error: {
        message: 'Not authorized to update this student record'
      }
    });
  }

  console.log('[AUTH AUTHORIZE] Authorization successful: Student can update their own record');
  next();
};

module.exports = { protect, authorize };
