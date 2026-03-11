# Task Management Application

A full-stack task management application with JWT authentication, built with React, Express.js, TypeScript, and Prisma ORM.

## Features

- **Authentication**: User signup and login with JWT tokens
- **Task Management**: Full CRUD operations for tasks
- **Task Status**: Track tasks as Pending, In Progress, or Completed
- **Pagination**: Navigate through tasks with pagination
- **Protected Routes**: Secure API endpoints and frontend routes
- **API Documentation**: Swagger/OpenAPI documentation available

## Tech Stack

### Backend
- Express.js with TypeScript
- Prisma ORM with PostgreSQL
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation
- Swagger for API documentation

### Frontend
- React with TypeScript
- React Router for navigation
- Axios for API calls
- React Hook Form for form management
- Vite for build tooling

## Project Structure

```
juvare/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/      # Auth middleware
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Validation utilities
│   │   ├── config/          # Swagger config
│   │   └── app.ts           # Express app
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── App.tsx          # Main app component
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/taskmanagement?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

4. Generate Prisma client:
```bash
npm run prisma:generate
```

5. Run database migrations:
```bash
npm run prisma:migrate
```

6. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:3001`
API documentation will be available at `http://localhost:3001/api-docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_BASE_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login user

### Tasks (Protected - requires JWT token)
- `GET /tasks?page=1&limit=10&search=query` - Get all tasks with pagination and search
  - `page` - Page number (default: 1)
  - `limit` - Items per page (default: 10)
  - `search` - Search tasks by title or description (optional)
  - **Note**: Regular users see only their tasks. Admins see all tasks.
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

### Health Check
- `GET /health` - Server health check

## Database Schema

### User
- `id` (UUID)
- `email` (String, unique)
- `password` (String, hashed with bcrypt)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Task
- `id` (UUID)
- `title` (String, required)
- `description` (String, optional)
- `status` (Enum: PENDING, IN_PROGRESS, COMPLETED)
- `userId` (UUID, foreign key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## Features

### ✅ Implemented Bonus Features

- **Password Hashing**: Passwords are hashed using bcrypt (10 salt rounds)
- **Pagination**: Tasks support pagination with configurable page size
- **Search Functionality**: Search tasks by title or description
- **API Documentation**: Full Swagger/OpenAPI documentation available at `/api-docs`

## Security Features

- Passwords are hashed using bcrypt (10 salt rounds)
- JWT tokens expire after 24 hours and include user role
- Protected routes verify user ownership
- Role-based access control for admin features
- Input validation on all endpoints
- CORS configured for frontend origin

## Development

### Backend Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Testing

1. Start both backend and frontend servers
2. Access the frontend at `http://localhost:5173` (or the port shown in terminal)
3. Sign up for a new account
4. Login with your credentials
5. Create, edit, and delete tasks
6. Test pagination if you have multiple tasks
7. Use the search bar to filter tasks by title or description
8. (Optional) Set a user as admin in the database to test admin features

## API Documentation

Once the backend server is running, visit `http://localhost:3001/api-docs` to view the interactive Swagger documentation.

## License

ISC
