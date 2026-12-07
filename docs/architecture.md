# Architecture

## High-Level Architecture

React Frontend
│
▼
Node.js + Express API
│
▼
PostgreSQL Database

```

## Frontend Responsibilities
 
The React frontend is responsible for:

- User interface (UI)

- Displaying books, reviews and comments

- Sending requests to the backend API

- Handling user authentication state

- Form validation

## Backend Responsibilities

The Node.js + Express backend is responsible for:

- Providing REST API endpoints
- User authentication and authorization
- Business logic
- Processing requests from the frontend
- Communicating with the PostgreSQL database
- Data validation

## Database Responsibilities
 
The PostgreSQL database is responsible for:
 
- Storing users
- Storing books
- Storing reviews
- Storing comments
- Storing reading statuses
- Maintaining relationships between tables
- Ensuring data integrity and consistency
```