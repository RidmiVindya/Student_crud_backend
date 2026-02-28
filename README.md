# Student CRUD Application

A RESTful API application for managing student records built with Node.js, Express.js, and MongoDB. This application follows the MVC (Model-View-Controller) architecture pattern and includes full CRUD (Create, Read, Update, Delete) functionality.

## Features

- Full CRUD operations for student management
- Student authentication with JWT tokens
- Password-protected student updates (students can only update their own records)
- Input validation and error handling
- MongoDB integration with Mongoose
- RESTful API design
- MVC architecture pattern
- Environment-based configuration

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update the following:
   - `MONGODB_URI` - MongoDB connection string
     - For local MongoDB: `mongodb://localhost:27017/studentcrud`
     - For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/studentcrud`
   - `JWT_SECRET` - Secret key for JWT token generation (use a strong random string in production)
   - `JWT_EXPIRE` - Token expiration time (default: 30d)

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### Authentication Endpoints

Base URL: `http://localhost:3000/api/auth`

#### Login

**POST** `/api/auth/login`

Authenticate a student and receive a JWT token.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "student": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "age": 20,
      "grade": "A"
    }
  }
}
```

**Error Response (401) - Invalid Credentials:**
```json
{
  "success": false,
  "error": {
    "message": "Invalid credentials"
  }
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "password123"
  }'
```

#### Get Current Student

**GET** `/api/auth/me`

Get the currently authenticated student's information. Requires authentication.

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 20,
    "grade": "A",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Example cURL:**
```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <your_token>"
```

### Student Endpoints

Base URL: `http://localhost:3000/api/students`

### 1. Create a New Student

**POST** `/api/students`

Creates a new student record.

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 20,
  "grade": "A",
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Note:** Password is required and must be at least 6 characters long.

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "age": 20,
    "grade": "A",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (400) - Validation Error:**
```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "errors": [
      {
        "field": "age",
        "message": "Age must be a number between 5 and 100"
      }
    ]
  }
}
```

**Error Response (409) - Duplicate Email:**
```json
{
  "success": false,
  "error": {
    "message": "Email already exists",
    "field": "email"
  }
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": 20,
    "grade": "A",
    "email": "john.doe@example.com"
  }'
```

### 2. Get All Students

**GET** `/api/students`

Retrieves all student records.

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "age": 20,
      "grade": "A",
      "email": "john.doe@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

**Example cURL:**
```bash
curl -X GET http://localhost:3000/api/students
```

### 3. Get Student by ID

**GET** `/api/students/:id`

Retrieves a specific student by their ID.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "age": 20,
    "grade": "A",
    "email": "john.doe@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404) - Not Found:**
```json
{
  "success": false,
  "error": {
    "message": "Student not found"
  }
}
```

**Error Response (400) - Invalid ID:**
```json
{
  "success": false,
  "error": {
    "message": "Invalid student ID format"
  }
}
```

**Example cURL:**
```bash
curl -X GET http://localhost:3000/api/students/507f1f77bcf86cd799439011
```

### 4. Update Student

**PUT** `/api/students/:id`

Updates an existing student record. **Requires authentication** - students can only update their own records.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Jane Doe",
  "age": 21,
  "grade": "B",
  "email": "jane.doe@example.com",
  "password": "newpassword123"
}
```

**Note:** All fields are optional. Password can be updated if provided (must be at least 6 characters).

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Jane Doe",
    "age": 21,
    "grade": "B",
    "email": "jane.doe@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
}
```

**Error Response (401) - Not Authorized:**
```json
{
  "success": false,
  "error": {
    "message": "Not authorized to access this route"
  }
}
```

**Error Response (403) - Forbidden:**
```json
{
  "success": false,
  "error": {
    "message": "Not authorized to update this student record"
  }
}
```

**Error Response (404) - Not Found:**
```json
{
  "success": false,
  "error": {
    "message": "Student not found"
  }
}
```

**Example cURL:**
```bash
curl -X PUT http://localhost:3000/api/students/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{
    "name": "Jane Doe",
    "age": 21,
    "grade": "B",
    "email": "jane.doe@example.com"
  }'
```

### 5. Delete Student

**DELETE** `/api/students/:id`

Deletes a student record.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Student deleted successfully",
    "student": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "age": 20,
      "grade": "A",
      "email": "john.doe@example.com",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

**Error Response (404) - Not Found:**
```json
{
  "success": false,
  "error": {
    "message": "Student not found"
  }
}
```

**Example cURL:**
```bash
curl -X DELETE http://localhost:3000/api/students/507f1f77bcf86cd799439011
```

## Student Model Schema

The Student model includes the following fields:

- **name** (String, required): Student's full name (min 2 characters)
- **age** (Number, required): Student's age (between 5 and 100)
- **grade** (String, required): Student's grade (A, B, C, D, or F)
- **email** (String, required, unique): Student's email address (must be valid email format)
- **password** (String, required): Student's password (min 6 characters, hashed before storage)
- **createdAt** (Date, auto-generated): Timestamp when record was created
- **updatedAt** (Date, auto-generated): Timestamp when record was last updated

## Project Structure

```
studentcrud/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── studentController.js # Business logic for student operations
├── models/
│   └── Student.js           # Mongoose schema/model definition
├── routes/
│   └── studentRoutes.js     # API route definitions
├── middleware/
│   ├── errorHandler.js      # Global error handling middleware
│   └── validation.js        # Input validation middleware
├── .env                     # Environment variables
├── .gitignore              # Git ignore file
├── package.json            # Dependencies and scripts
├── server.js               # Application entry point
└── README.md               # Documentation
```

## Error Handling

The application includes comprehensive error handling:

- **400 Bad Request**: Validation errors or invalid input
- **404 Not Found**: Resource not found
- **409 Conflict**: Duplicate email address
- **500 Internal Server Error**: Server-side errors

All error responses follow a consistent format:
```json
{
  "success": false,
  "error": {
    "message": "Error message",
    "errors": [] // Optional: array of validation errors
  }
}
```

## Validation Rules

- **Name**: Required, minimum 2 characters, trimmed
- **Age**: Required, must be an integer between 5 and 100
- **Grade**: Required, must be one of: A, B, C, D, F
- **Email**: Required, must be a valid email format, unique, lowercase, trimmed
- **Password**: Required for registration, minimum 6 characters (optional for updates)

## Authentication

The application uses JWT (JSON Web Tokens) for authentication. To update a student record:

1. Login using `/api/auth/login` with email and password
2. Receive a JWT token in the response
3. Include the token in the `Authorization` header as `Bearer <token>` when making update requests
4. Students can only update their own records (authorization is enforced)

## Environment Variables

The following environment variables can be configured in `.env`:

- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `NODE_ENV`: Environment mode (development/production)

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling tool
- **express-validator**: Input validation library
- **dotenv**: Environment variable management
- **cors**: Cross-origin resource sharing middleware
- **jsonwebtoken**: JWT token generation and verification
- **bcryptjs**: Password hashing

## License

ISC
