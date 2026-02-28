const { body, validationResult } = require('express-validator');

// Validation rules for student
const validateStudent = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),
  
  body('age')
    .notEmpty()
    .withMessage('Age is required')
    .isInt({ min: 5, max: 100 })
    .withMessage('Age must be a number between 5 and 100'),
  
  body('grade')
    .notEmpty()
    .withMessage('Grade is required')
    .isIn(['A', 'B', 'C', 'D', 'F'])
    .withMessage('Grade must be one of: A, B, C, D, F'),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

// Validation rules for student update (password optional)
const validateStudentUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),
  
  body('age')
    .optional()
    .isInt({ min: 5, max: 100 })
    .withMessage('Age must be a number between 5 and 100'),
  
  body('grade')
    .optional()
    .isIn(['A', 'B', 'C', 'D', 'F'])
    .withMessage('Grade must be one of: A, B, C, D, F'),
  
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

// Middleware to check validation results
const checkValidation = (req, res, next) => {
  console.log('[VALIDATION] Starting validation check');
  console.log('[VALIDATION] Request method:', req.method);
  console.log('[VALIDATION] Request path:', req.path);
  console.log('[VALIDATION] Request body:', JSON.stringify(req.body, null, 2));
  
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    console.log('[VALIDATION] Validation failed:', errors.array());
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        errors: errors.array().map(err => ({
          field: err.path || err.param,
          message: err.msg
        }))
      }
    });
  }
  
  console.log('[VALIDATION] Validation passed successfully');
  next();
};

module.exports = {
  validateStudent,
  validateStudentUpdate,
  checkValidation
};
