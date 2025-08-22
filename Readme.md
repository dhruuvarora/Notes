# Collaborative Notes Backend

A RESTful API backend for a collaborative notes application built with Node.js, Express.js, and JWT authentication. This project implements a complete MVC architecture with role-based access control for managing notes, workspaces, and team collaboration.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with Admin and Collaborator roles
- **Notes Management**: Create, edit, delete, and tag notes with filtering capabilities
- **Workspace Collaboration**: Admins can create workspaces and invite collaborators
- **Invitation System**: Send, accept, or reject collaboration invitations
- **Tag-based Filtering**: Search and filter notes using tags
- **Role-based Permissions**: Different access levels for admins and collaborators
- **Input Validation**: Comprehensive validation using Joi
- **MVC Architecture**: Clean separation of concerns with models, views, and controllers

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **Storage**: In-memory (easily replaceable with MongoDB/PostgreSQL)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

## 🔧 Installation & Setup

### 1. Fork the Repository

1. Click the "Fork" button at the top right of this repository
2. This creates a copy of the repository in your GitHub account

### 2. Clone Your Fork

```bash
# Clone your forked repository
git clone https://github.com/YOUR_USERNAME/collaborative-notes-backend.git

# Navigate to the project directory
cd collaborative-notes-backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your configuration
nano .env  # or use your preferred editor
```

**Required Environment Variables:**
```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

### 5. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000` (or your specified PORT).

## 🧪 Testing the API

### Basic Health Check

```bash
# Test if server is running
curl http://localhost:3000/

# Health check endpoint
curl http://localhost:3000/health
```

### Authentication Flow

```bash
# Register a new admin user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123",
    "name": "Admin User",
    "role": "admin"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

## 📁 Project Structure

```
collaborative-notes-backend/
├── server.js                 # Entry point
├── package.json              # Dependencies and scripts
├── .env.example              # Environment variables template
├── .env                      # Your environment variables (git-ignored)
├── README.md                 # This file
├── controllers/              # Business logic layer
│   ├── authController.js     # Authentication logic
│   ├── noteController.js     # Notes management
│   ├── workspaceController.js # Workspace management
│   └── collaborationController.js # Collaboration logic
├── models/                   # Data layer
│   ├── User.js              # User model
│   ├── Note.js              # Note model
│   ├── Workspace.js         # Workspace model
│   └── Collaboration.js     # Collaboration model
├── routes/                   # API routes
│   ├── authRoutes.js        # Authentication endpoints
│   ├── noteRoutes.js        # Note endpoints
│   ├── workspaceRoutes.js   # Workspace endpoints
│   └── collaborationRoutes.js # Collaboration endpoints
├── middleware/               # Custom middleware
│   └── auth.js              # Authentication middleware
└── validators/               # Input validation
    ├── authValidator.js     # Auth validation rules
    └── noteValidator.js     # Note validation rules
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Notes
- `POST /api/notes` - Create note
- `GET /api/notes` - Get all accessible notes
- `GET /api/notes/:id` - Get specific note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Workspaces
- `POST /api/workspaces` - Create workspace (Admin only)
- `GET /api/workspaces` - Get user's workspaces
- `GET /api/workspaces/:id` - Get workspace details

### Collaborations
- `POST /api/collaborations/invite` - Invite collaborator (Admin only)
- `GET /api/collaborations/invitations` - Get pending invitations
- `PUT /api/collaborations/invitations/:id/respond` - Accept/reject invitation
- `GET /api/collaborations/workspace/:workspaceId` - Get workspace collaborations

## 📝 Usage Examples

### Creating a Note with Tags

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Project Meeting Notes",
    "body": "Discussed project timeline and deliverables",
    "tags": ["meeting", "project", "important"]
  }'
```

### Filtering Notes by Tags

```bash
curl "http://localhost:3000/api/notes?tags=meeting,important" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Inviting a Collaborator

```bash
curl -X POST http://localhost:3000/api/collaborations/invite \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "workspaceId": "workspace-id-here",
    "collaboratorEmail": "colleague@example.com"
  }'
```

## 🛡️ Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Passwords are hashed using bcryptjs
- **Role-based Access**: Different permissions for admins and collaborators
- **Input Validation**: All inputs are validated using Joi schemas
- **CORS Protection**: Cross-origin resource sharing configuration

## 🔄 Development Workflow

### Adding New Features

1. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes following the MVC pattern

3. Test your changes:
   ```bash
   npm run dev
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "Add: your feature description"
   git push origin feature/your-feature-name
   ```

5. Create a Pull Request on GitHub

### Code Style Guidelines

- Use meaningful variable and function names
- Follow the existing MVC structure
- Add proper error handling
- Include input validation for new endpoints
- Write clear commit messages

## 🚀 Production Deployment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=8080
JWT_SECRET=your-very-secure-production-secret-key
# Add database connection strings when implemented
```

### Deployment Considerations

1. **Database**: Replace in-memory storage with MongoDB/PostgreSQL
2. **Environment**: Set `NODE_ENV=production`
3. **Security**: Use strong JWT secrets and HTTPS
4. **Monitoring**: Add logging and health check endpoints
5. **Rate Limiting**: Implement API rate limiting
6. **Documentation**: Generate API docs with Swagger/OpenAPI

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or run into issues:

1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 📄 License


## Acknowledgments

- Express.js team for the excellent web framework
- JWT.io for authentication standards
- Joi validation library
- All contributors who help improve this project

---

**Happy Coding! 🎉**