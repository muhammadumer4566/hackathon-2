# Todo Full-Stack Web Application

This is a todo application built with FastAPI, SQLModel, and Neon PostgreSQL as part of the Spec-Driven Development Hackathon Phase II.

## Backend Foundation & Persistence

This feature implements the backend foundation for the Todo application with CRUD operations for tasks.

### Features

- Create, read, update, and delete todo tasks
- Data persistence using SQLModel and PostgreSQL
- RESTful API endpoints
- Proper error handling and validation

### Tech Stack

- Python 3.11
- FastAPI
- SQLModel
- Pydantic
- Neon PostgreSQL (with SQLite for development)

### Setup

1. Clone the repository
2. Install dependencies: `pip install -r requirements.txt`
3. Set up environment variables (optional, defaults to SQLite):
   ```
   DATABASE_URL=postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/dbname?sslmode=require
   ```
4. Run the application: `uvicorn backend.src.api.main:app --reload`

### Authentication Setup

1. The application automatically validates JWT tokens on all protected endpoints
2. Include the JWT token in the Authorization header as: `Authorization: Bearer <token>`
3. The application will extract the user ID from the token's `sub` claim
4. Requests are validated against the user ID to ensure data access is limited to the authenticated user's own data
