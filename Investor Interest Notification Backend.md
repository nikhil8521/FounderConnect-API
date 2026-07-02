# Investor Interest Notification Backend

This project implements an Investor Interest Notification Backend using Bun, Express.js, TypeScript, PostgreSQL (Prisma), Redis Pub/Sub, and Socket.IO.

## Features

- User authentication with JWT.
- Express interest in startups.
- Real-time notifications for founders when an investor expresses interest.
- Centralized error handling.
- Input validation with Zod.
- Modular and scalable architecture.

## Tech Stack

- **Runtime**: Bun
- **Web Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Real-time Communication**: Redis Pub/Sub, Socket.IO
- **Authentication**: JWT, bcrypt
- **Environment Variables**: dotenv
- **Validation**: Zod

## Project Structure

```
src/
├── config/             # Configuration files
├── controllers/        # Request handlers
├── middleware/         # Express middleware
├── routes/             # API routes
├── services/           # Business logic and database interactions
├── sockets/            # Socket.IO event handlers
├── utils/              # Utility functions
├── types/              # TypeScript custom types and interfaces
├── app.ts              # Express application setup
└── server.ts           # Server entry point
prisma/                 # Prisma schema and migrations
```

## Setup

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd investor-notification-backend
   ```

2. Install dependencies using Bun:

   ```bash
   bun install
   ```

### Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```dotenv
DATABASE_URL="postgresql://user:password@localhost:5432/investor_notification?schema=public"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="supersecretjwtkey"
PORT=3000
```

- `DATABASE_URL`: Connection string for your PostgreSQL database.
- `REDIS_URL`: Connection string for your Redis instance.
- `JWT_SECRET`: Secret key for JWT token generation and verification.
- `PORT`: Port on which the server will run.

### Database Setup

1. Generate Prisma client and run migrations:

   ```bash
   bun run prisma:migrate
   ```

### Run Commands

- **Development Mode (with hot-reloading)**:

  ```bash
  bun run dev
  ```

- **Build for Production**:

  ```bash
  bun run build
  ```

- **Start Production Server**:

  ```bash
  bun run start
  ```

## API Documentation

### 1. Express Interest

**Endpoint**: `POST /api/interests/express`

**Description**: Allows an authenticated investor to express interest in a startup. Prevents duplicate interests.

**Authentication**: JWT Required

**Request Body**:

```json
{
  "startupId": "<startup-id>"
}
```

**Success Response (200 OK)**:

```json
{
  "message": "Interest submitted successfully"
}
```

**Duplicate Interest Response (409 Conflict)**:

```json
{
  "message": "Already interested"
}
```

### 2. Get Notifications

**Endpoint**: `GET /api/notifications`

**Description**: Retrieves recent notifications for the logged-in user, sorted by latest first.

**Authentication**: JWT Required

**Success Response (200 OK)**:

```json
[
  {
    "id": "<notification-id>",
    "userId": "<user-id>",
    "message": "<notification-message>",
    "isRead": false,
    "createdAt": "2023-01-01T12:00:00Z"
  }
]
```

## Testing Instructions

_Details on how to test the API endpoints will be provided here._
