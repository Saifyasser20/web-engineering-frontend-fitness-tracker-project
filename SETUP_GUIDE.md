# Fitness Tracker - Complete Setup Guide

This guide provides step-by-step instructions for setting up and running both the backend and frontend of the Fitness Tracker application.

## 📋 Prerequisites

### System Requirements
- Windows 10 or higher (or Linux/macOS equivalent)
- At least 4GB RAM
- 5GB free disk space

### Required Software
1. **Docker Desktop** - For running SQL Server
   - Download: https://www.docker.com/products/docker-desktop
   - Installation: Follow the official guide

2. **.NET 10 SDK** - For the backend
   - Download: https://dotnet.microsoft.com/download
   - Install the SDK version 10.0 or higher

3. **Node.js (v16+)** - For the frontend
   - Download: https://nodejs.org
   - LTS version recommended

4. **Visual Studio Code** (Optional but recommended)
   - Download: https://code.visualstudio.com

5. **Git** - For version control
   - Download: https://git-scm.com

## 🔧 Installation Steps

### Step 1: Start SQL Server in Docker

```powershell
# Open PowerShell and run:
docker run -e "ACCEPT_EULA=Y" `
  -e "SA_PASSWORD=Fitness!1234" `
  -p 1433:1433 `
  --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest
```

**Verify SQL Server is running:**
```powershell
docker ps
```

You should see the sqlserver container running.

### Step 2: Setup Backend API

Navigate to the backend repository:
```bash
cd "path/to/web-engineering-project-1"
```

**Build the project:**
```bash
dotnet build
```

**Apply database migrations:**
```bash
dotnet ef database update
```

**Run the backend:**
```bash
dotnet run
```

The API should start on `http://localhost:5000`

**Verify backend is running:**
- Open browser and navigate to: `http://localhost:5000/api/health`
- You should see a success response

### Step 3: Setup Frontend

Navigate to the frontend directory:
```bash
cd "path/to/fitness-tracker-frontend"
```

**Install dependencies:**
```bash
npm install
```

**Start the development server:**
```bash
npm run dev
```

The frontend will open at `http://localhost:5173`

## 🚀 Running the Application

### Terminal 1: Backend
```bash
cd "path/to/web-engineering-project-1"
dotnet run
# API running on http://localhost:5000
```

### Terminal 2: Frontend
```bash
cd "path/to/fitness-tracker-frontend"
npm run dev
# Frontend running on http://localhost:5173
```

### Terminal 3: Docker (if needed)
```bash
# Keep Docker running with SQL Server
docker ps  # Verify container is running
```

## 🧪 Testing the Application

### Create Test Accounts

#### Athlete Account
1. Navigate to `http://localhost:5173/signup`
2. Select "🏃 Athlete"
3. Fill in the form:
   - First Name: John
   - Last Name: Doe
   - Email: athlete@example.com
   - Password: Password123
4. Click "Sign Up"
5. Login with these credentials

#### Coach Account
1. Navigate to `http://localhost:5173/signup`
2. Select "👨‍🏫 Coach"
3. Fill in the form:
   - First Name: Jane
   - Last Name: Smith
   - Email: coach@example.com
   - Password: Password123
4. Click "Sign Up"
5. Login with these credentials

### Test Features

#### As Athlete:
- ✅ Login successfully
- ✅ View home page
- ✅ Navigate to WODs
- ✅ View list of workouts
- ✅ Click on a workout to see details
- ❌ Cannot create/edit/delete workouts (expected)

#### As Coach:
- ✅ Login successfully
- ✅ View home page
- ✅ Navigate to WODs
- ✅ View list of workouts
- ✅ Click on a workout to see details
- ✅ Create new workout
- ✅ Edit existing workout
- ✅ Delete workout

## 📊 Application Structure

```
fitness-tracker/
├── web-engineering-project-1/     # Backend (C# ASP.NET Core)
│   ├── Controllers/
│   ├── Models/
│   ├── Data/
│   ├── Services/
│   ├── DTOs/
│   └── Program.cs
│
└── fitness-tracker-frontend/      # Frontend (React)
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## 🔌 API Communication

The frontend communicates with the backend through REST API endpoints:

### Base URL
```
http://localhost:5000/api
```

### Authentication Flow
1. User submits credentials
2. Backend validates and returns JWT token
3. Token stored in HTTP-only cookie
4. Cookie automatically sent with each request
5. Backend validates token for protected routes

### Example Request (via Axios)
```javascript
// Already configured in apiService.js
const response = await apiClient.get('/wods');
// withCredentials: true enables cookie sending
```

## 🐛 Troubleshooting

### Issue: Backend fails to start
**Error:** "Cannot connect to database"
**Solution:**
```bash
# Verify SQL Server container is running
docker ps

# If not running, start it:
docker start sqlserver

# Check logs:
docker logs sqlserver
```

### Issue: Frontend shows blank page
**Error:** "Failed to fetch WODs"
**Solution:**
1. Check browser console (F12) for errors
2. Verify backend is running on port 5000
3. Check network tab in DevTools
4. Ensure CORS is enabled on backend

### Issue: Login fails with 401
**Error:** "Unauthorized"
**Solution:**
1. Verify credentials are correct
2. Check database has user data
3. Verify JWT configuration on backend
4. Check browser cookies (DevTools > Application > Cookies)

### Issue: Port already in use
**Error:** "EADDRINUSE: address already in use"
**Solution:**
```powershell
# Find process using port 5173 (frontend)
netstat -ano | findstr :5173

# Kill the process
taskkill /PID <process_id> /F

# For port 5000 (backend)
netstat -ano | findstr :5000
taskkill /PID <process_id> /F
```

### Issue: SQL Server container won't start
**Error:** "Docker error"
**Solution:**
```bash
# Remove old container
docker rm sqlserver

# Start fresh
docker run -e "ACCEPT_EULA=Y" `
  -e "SA_PASSWORD=Fitness!1234" `
  -p 1433:1433 `
  --name sqlserver `
  -d mcr.microsoft.com/mssql/server:2022-latest
```

## 📝 Development Workflow

### Making Changes

#### Backend Changes
1. Make changes in the backend project
2. Backend will auto-reload (if using `dotnet watch run`)
3. Test with Postman or browser

#### Frontend Changes
1. Make changes in the React files
2. Frontend will hot-reload automatically
3. Changes visible immediately in browser

### Common Development Commands

**Backend:**
```bash
# Watch mode with auto-reload
dotnet watch run

# Run tests
dotnet test

# Build release
dotnet build -c Release
```

**Frontend:**
```bash
# Development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint
```

## 🔐 Security Notes

1. **Never commit `.env` file** with sensitive data
2. **HTTP-only cookies** prevent XSS attacks
3. **CORS** is configured for localhost development
4. **Passwords** are hashed with BCrypt
5. **JWT tokens** have expiration times

## 📦 Deployment Preparation

### Frontend Production Build
```bash
npm run build
# Creates dist/ folder with optimized files
```

### Backend Production Build
```bash
dotnet build -c Release
# Creates release binaries
```

## 🎓 Learning Resources

### React Documentation
- https://react.dev
- Official React tutorials and guides

### React Router
- https://reactrouter.com
- Client-side routing tutorial

### Axios Documentation
- https://axios-http.com
- HTTP client library guide

### ASP.NET Core
- https://learn.microsoft.com/en-us/aspnet/core
- Official Microsoft documentation

## ✅ Verification Checklist

Before starting development, verify:
- [ ] SQL Server running in Docker
- [ ] Backend API starts without errors
- [ ] Frontend builds successfully
- [ ] Can access http://localhost:5173
- [ ] Can create user account
- [ ] Can login successfully
- [ ] Can view WODs list
- [ ] Can create/edit/delete WODs (as coach)

## 📞 Support & Resources

- **Backend Issues**: Check backend README
- **Frontend Issues**: Check frontend README
- **Docker Issues**: https://docs.docker.com
- **Node.js Issues**: https://nodejs.org/docs

## 🎉 You're Ready!

Your Fitness Tracker application is now set up and ready for development!

---

**Last Updated**: May 2026
**Version**: 1.0.0
