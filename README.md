# SecureConnect – Secure Connect and Communication Platform

## Project Overview

SecureConnect is a secure communication platform developed using Node.js, Express.js, and MongoDB. It provides user authentication, protected APIs, secure note management, role-based access control, and real-time communication.

The project uses JWT (JSON Web Tokens) for authentication, bcrypt for password hashing, Socket.IO for real-time chat, and Node.js EventEmitter for event-driven functionality.

## Features

- **User Registration:** Users can create accounts using their username, email, and password.
- **Secure Login:** Users can log in using their registered credentials.
- **Password Hashing:** Passwords are encrypted using bcrypt before being stored in MongoDB.
- **JWT Authentication:** JSON Web Tokens are used to authenticate users.
- **Protected Routes:** Only authenticated users can access protected APIs.
- **Secure Notes API:** Users can create, view, update, and delete their own notes.
- **Role-Based Access Control (RBAC):** Access to admin routes is restricted based on user roles.
- **Real-Time Chat:** Socket.IO enables real-time messaging between connected users.
- **Event-Driven Functionality:** Node.js EventEmitter triggers an event whenever a new user registers.
- **MongoDB Integration:** User and note data are stored in MongoDB.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| JSON Web Token | User authentication |
| dotenv | Environment variable management |
| Socket.IO | Real-time communication |
| socket.io-client | Chat client |
| EventEmitter | Event-driven programming |

## Project Structure

```text
SecureConnect/
│
├── config/
│   └── db.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
│
├── utils/
│   └── eventEmitter.js
│
├── screenshots/
│
├── chatClient.js
├── server.js
├── package.json
├── package-lock.json
├── .env
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd SecureConnect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
DB_MODE=local
LOCAL_DB_URL=mongodb://127.0.0.1:27017/secure_connect
ATLAS_DB_URL=YOUR_MONGODB_ATLAS_URL
JWT_SECRET=YOUR_SECRET_KEY
```

Use your own MongoDB connection string and a strong JWT secret. Never upload your `.env` file to GitHub.

### 5. Start the server

```bash
node server.js
```

The server runs at:

```text
http://localhost:5000
```

Expected terminal output:

```text
Server running on port 5000
MongoDB Connected Successfully!
```

## API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login and generate JWT |

### Protected APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile` | Access authenticated user profile |
| GET | `/api/admin` | Admin-only route |

### Secure Notes APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get logged-in user's notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

**Authentication:** Protected routes require a valid JWT in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Real-Time Chat

SecureConnect uses Socket.IO for real-time communication.

To start the chat client:

```bash
node chatClient.js
```

Run the command in two separate terminals to connect two chat clients.

The chat client authenticates using a JWT token and sends messages using the `chatMessage` event. Connected clients receive messages through the `receiveMessage` event.

## EventEmitter

Node.js EventEmitter is used to implement event-driven functionality.

When a new user successfully registers, the application emits the `userRegistered` event.

The event listener displays a message in the server terminal:

```text
New user registered: TestUser
```

## Security Implementation

- Passwords are stored as bcrypt hashes.
- JWT tokens verify user authentication.
- Protected routes use authentication middleware.
- Admin routes use role-based authorization.
- Users can access and modify only their own notes.
- Environment variables are used to protect configuration details.

## Screenshots

The `screenshots` folder contains practical evidence of the application's functionality, including:

- User registration
- User login
- Protected route access
- Secure Notes API
- RBAC authorization
- Socket.IO chat
- EventEmitter execution
- MongoDB connection

## Testing

The APIs can be tested using Postman.

The real-time chat can be tested by running multiple chat clients in separate terminals.

## Conclusion

SecureConnect demonstrates the implementation of secure authentication, authorization, database operations, protected APIs, event-driven programming, and real-time communication using Node.js and Express.js.

The project combines important backend development concepts into a single secure communication platform.

## Author

Developed as part of the Web Development 3 Lab Assignment.
