# TaskFlow API

**Tagline:** RESTful backend service for task management

## Overview

TaskFlow API is a secure RESTful API built with Node.js and Express that serves as the backend for the TaskFlow Lite application. It handles all CRUD operations for tasks through standardized endpoints with proper error handling, validation, and security measures. The API uses MongoDB Atlas (cloud database) with Mongoose ODM for persistent data storage.

## Features

- ✅ **RESTful API Design** - Resource-oriented endpoints with proper HTTP methods
- ✅ **CRUD Operations** - Create, Read, Update, Delete tasks
- ✅ **Input Validation** - Comprehensive validation and sanitization
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **Security** - Helmet.js security headers and CORS configuration
- ✅ **Request Logging** - Morgan HTTP request logger
- ✅ **Health Check** - Server health monitoring endpoint
- ✅ **MongoDB Integration** - Cloud database with MongoDB Atlas
- ✅ **Mongoose ODM** - Object Data Modeling with schema validation
- ✅ **Data Persistence** - Permanent data storage in cloud database
- ✅ **Advanced Queries** - Text search, pagination, and filtering

## Project Structure

```
taskflow-api/
├── server.js                    # Entry point
├── package.json                 # Dependencies and scripts
├── .env                         # Environment variables (create from .env.example)
├── .env.example                 # Environment variables template
├── src/
│   ├── db/
│   │   └── connect.js          # MongoDB connection
│   ├── models/
│   │   └── Task.js             # Mongoose Task model/schema
│   ├── routes/
│   │   └── taskRoutes.js       # Task API endpoints
│   ├── controllers/
│   │   └── taskController.js   # Business logic (MongoDB operations)
│   ├── middleware/
│   │   ├── errorHandler.js      # Error handling middleware
│   │   └── security.js          # Security headers
│   └── utils/
│       └── taskUtils.js         # Helper functions (legacy)
└── tests/
    └── TaskFlow_API.postman_collection.json  # Postman test suite
```

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB Atlas account (free tier available) - [Sign up here](https://www.mongodb.com/cloud/atlas/register)

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd taskflow-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up MongoDB Atlas:**
   - Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
   - Create a free M0 cluster
   - Create a database user (Database Access → Add New User)
   - Whitelist your IP address (Network Access → Add IP Address → Add Current IP Address)
   - Get your connection string (Clusters → Connect → Connect your application)
   - Copy the connection string

4. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/taskflow?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with your MongoDB Atlas credentials.

## Running the Server

### Development Mode
```bash
npm start
```

### Watch Mode (Auto-restart on changes)
```bash
npm run dev
```

The server will start on `http://localhost:5000` (or the PORT specified in `.env`)

## API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/health` | Health check | 200 OK |
| GET | `/api/tasks` | Get all tasks | 200 OK, 500 Error |
| GET | `/api/tasks/:id` | Get single task | 200 OK, 404 Not Found |
| POST | `/api/tasks` | Create new task | 201 Created, 400 Bad Request |
| PUT | `/api/tasks/:id` | Update task | 200 OK, 404 Not Found |
| DELETE | `/api/tasks/:id` | Delete task | 204 No Content, 404 Not Found |

## Request/Response Examples

### Create Task
**Request:**
```http
POST /api/tasks
Content-Type: application/json

{
    "text": "Learn Node.js and Express"
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "text": "Learn Node.js and Express",
        "completed": false,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
    }
}
```

### Get All Tasks
**Request:**
```http
GET /api/tasks
```

**Response:**
```json
{
    "success": true,
    "count": 2,
    "data": [
        {
            "id": 1,
            "text": "Learn Node.js",
            "completed": false,
            "createdAt": "2024-01-01T00:00:00.000Z",
            "updatedAt": "2024-01-01T00:00:00.000Z"
        },
        {
            "id": 2,
            "text": "Build API",
            "completed": true,
            "createdAt": "2024-01-01T00:00:00.000Z",
            "updatedAt": "2024-01-01T00:00:00.000Z"
        }
    ]
}
```

### Update Task
**Request:**
```http
PUT /api/tasks/1
Content-Type: application/json

{
    "text": "Updated task text",
    "completed": true
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "text": "Updated task text",
        "completed": true,
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T01:00:00.000Z"
    }
}
```

## Testing with Postman

1. **Import the collection:**
   - Open Postman
   - Click "Import"
   - Select `tests/TaskFlow_API.postman_collection.json`

2. **Run the tests:**
   - Make sure the server is running
   - Select the collection
   - Click "Run" to execute all tests

### Test Coverage

The Postman collection includes tests for:
- ✅ Health check endpoint
- ✅ Get all tasks
- ✅ Create task (valid and invalid)
- ✅ Get task by ID (found and not found)
- ✅ Update task
- ✅ Delete task (found and not found)

## Error Responses

### 400 Bad Request
```json
{
    "success": false,
    "error": "Task text cannot be empty"
}
```

### 404 Not Found
```json
{
    "success": false,
    "error": "Task not found"
}
```

### 500 Internal Server Error
```json
{
    "success": false,
    "error": "Internal Server Error",
    "message": "Error details (development only)"
}
```

## Validation Rules

- **Task Text:**
  - Required field
  - Must be a string
  - Minimum length: 2 characters
  - Maximum length: 500 characters
  - Cannot be empty or whitespace only

## Security Features

- **Helmet.js** - Sets various HTTP headers for security
- **CORS** - Configured for cross-origin requests
- **Input Sanitization** - XSS prevention
- **Security Headers** - Custom security headers middleware

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:8080
```

## Dependencies

- **express** - Web framework for Node.js
- **cors** - Cross-Origin Resource Sharing middleware
- **morgan** - HTTP request logger middleware
- **helmet** - Security headers middleware
- **mongoose** - MongoDB object modeling for Node.js
- **mongodb** - Official MongoDB driver
- **dotenv** - Environment variable management

## Development

### Code Structure

- **Routes** (`src/routes/`) - Define API endpoints
- **Controllers** (`src/controllers/`) - Handle business logic
- **Middleware** (`src/middleware/`) - Request/response processing
- **Utils** (`src/utils/`) - Helper functions

### Adding New Features

1. Create route in `src/routes/`
2. Add controller function in `src/controllers/`
3. Add validation in `src/utils/`
4. Update Postman collection in `tests/`

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication and authorization
- [ ] Rate limiting
- [ ] API versioning
- [ ] Request validation with Zod
- [ ] Swagger/OpenAPI documentation
- [ ] Unit and integration tests
- [ ] Docker containerization

## License

MIT License - Open source and available for educational purposes.

## Author

Built as part of TaskFlow project series - demonstrating full-stack development with Node.js and Express.

