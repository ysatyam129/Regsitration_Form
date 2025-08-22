# Registration Form - MERN Stack Project

Complete registration system with login/signup functionality using Next.js, Tailwind CSS, Node.js, Express, and MongoDB.

## Features
- ✅ User Registration with validation
- ✅ User Login with JWT authentication
- ✅ Form validation (checkUser.js)
- ✅ Toast notifications
- ✅ Responsive design with Tailwind CSS
- ✅ User data display on UI
- ✅ MongoDB database integration
- ✅ Password hashing with bcrypt

## Tech Stack
- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Custom validation functions
- **Notifications**: React Hot Toast

## Installation Steps

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Configuration
Create `.env` file in backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/registration_db
JWT_SECRET=your_jwt_secret_key_here_make_it_strong
```

### 5. Start MongoDB
- **Local MongoDB**: Run `mongod` command
- **MongoDB Atlas**: Update MONGODB_URI in .env file

### 6. Run the Application

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

### 7. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure
```
Registration Form/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.js
│   │   │   ├── page.js
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── AuthForm.js
│   │   │   └── UserList.js
│   │   └── utils/
│   │       ├── checkUser.js
│   │       └── api.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── next.config.js
└── README.md
```

## API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/users` - Get all users

## Form Validation Rules
- **Name**: Minimum 2 characters, letters and spaces only
- **Email**: Valid email format
- **Password**: Minimum 6 characters, must contain uppercase, lowercase, and number
- **Phone**: 10-digit number
- **Age**: Between 18-100

## Usage
1. Open http://localhost:3000
2. Register a new account or login with existing credentials
3. View your profile after successful authentication
4. Click "View Users" to see all registered users
5. Data is automatically saved to MongoDB database

## Troubleshooting
- Ensure MongoDB is running
- Check if ports 3000 and 5000 are available
- Verify environment variables in .env file
- Install all dependencies using npm install