# API Integration Guide

This document explains how the Fitness Tracker frontend integrates with the backend API.

## 🌍 API Base Configuration

### Default Configuration
```javascript
// src/services/apiService.js
const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,  // Important: Enables HTTP-only cookie handling
});
```

### Environment-Specific Configuration
For production deployment, update the base URL:

```javascript
// Development
const API_BASE_URL = 'http://localhost:5000/api';

// Staging
const API_BASE_URL = 'https://staging-api.fitnesstrack.com/api';

// Production
const API_BASE_URL = 'https://api.fitnesstrack.com/api';
```

## 🔐 Authentication Flow

### 1. Signup Process
```javascript
// POST /api/auth/athlete-signup
const response = await authService.athleteSignup({
  email: 'athlete@example.com',
  password: 'Password123',
  firstName: 'John',
  lastName: 'Doe'
});
// Response: { id, email, firstName, lastName, role }
```

**Implementation Location**: `src/pages/Signup.jsx`

### 2. Login Process
```javascript
// POST /api/auth/athlete-login
const response = await authService.athleteLogin({
  email: 'athlete@example.com',
  password: 'Password123'
});
// Response: { id, email, firstName, lastName, role, token }
// Token stored in HTTP-only cookie by backend
```

**Implementation Location**: `src/pages/Login.jsx`

### 3. Session Verification
```javascript
// GET /api/auth/current-user
const userData = await authService.getCurrentUser();
// Response: { id, email, firstName, lastName, role }
// Throws error if not authenticated (401)
```

**Implementation Location**: `src/components/Navigation.jsx`, `src/pages/Home.jsx`

### 4. Logout
```javascript
// POST /api/auth/logout
await authService.logout();
// Backend clears the HTTP-only cookie
```

**Implementation Location**: `src/components/Navigation.jsx`

## 📝 HTTP-Only Cookies

### Security Benefits
- Cookies are not accessible via JavaScript (`document.cookie`)
- Prevents XSS (Cross-Site Scripting) attacks
- Token automatically sent with every request
- Cannot be stolen by malicious scripts

### How It Works
```javascript
// Frontend makes request with credentials flag
const apiClient = axios.create({
  withCredentials: true  // Crucial for cookie handling
});

// Backend receives cookie in request headers
// Backend validates token from cookie
// No need to manually manage tokens in JavaScript
```

### Client-Side Verification
```javascript
// To verify if user is logged in:
try {
  const user = await authService.getCurrentUser();
  if (user) {
    // User is authenticated
  }
} catch (error) {
  // User is not authenticated
}
```

## 💼 WOD (Workout) Management

### Fetch All WODs
```javascript
// GET /api/wods
const wods = await wodService.getAllWODs();
// Response: [
//   {
//     id: '1',
//     name: 'Murph',
//     description: 'Classic CrossFit workout',
//     exercises: ['Push-ups', 'Squats', 'Pull-ups'],
//     difficulty: 'Advanced',
//     createdAt: '2024-05-06T10:00:00Z',
//     updatedAt: '2024-05-06T10:00:00Z'
//   },
//   ...
// ]
```

**Implementation Location**: `src/pages/WODList.jsx`

### Fetch Single WOD
```javascript
// GET /api/wods/:id
const wod = await wodService.getWODById('1');
// Response: { id, name, description, exercises, difficulty, createdAt, updatedAt }
```

**Implementation Location**: `src/pages/WODDetail.jsx`

### Create WOD
```javascript
// POST /api/wods
// Note: Only coaches can create WODs
const newWod = await wodService.createWOD({
  name: 'Fran',
  description: '21-15-9 reps of Thrusters and Pull-ups',
  exercises: ['Thrusters', 'Pull-ups'],
  difficulty: 'Intermediate'
});
// Response: { id, name, description, exercises, difficulty, createdAt, updatedAt }
```

**Implementation Location**: `src/pages/CreateWOD.jsx`

**Authorization**: Coach role required
**Status Code**: 201 (Created)

### Update WOD
```javascript
// PUT /api/wods/:id
// Note: Only coaches can update WODs
const updated = await wodService.updateWOD('1', {
  name: 'Fran Modified',
  description: 'Updated description',
  exercises: ['Thrusters', 'Pull-ups', 'Box jumps'],
  difficulty: 'Advanced'
});
// Response: { id, name, description, exercises, difficulty, updatedAt }
```

**Implementation Location**: `src/pages/WODDetail.jsx`

**Authorization**: Coach role required
**Status Code**: 200 (OK)

### Delete WOD
```javascript
// DELETE /api/wods/:id
// Note: Only coaches can delete WODs
await wodService.deleteWOD('1');
// Response: { message: 'WOD deleted successfully' }
```

**Implementation Location**: `src/pages/WODList.jsx`, `src/pages/WODDetail.jsx`

**Authorization**: Coach role required
**Status Code**: 204 (No Content)

## 📊 Assignments (Future Implementation)

These endpoints are available for future features:

```javascript
// Get all assignments
const assignments = await assignmentService.getAllAssignments();

// Get specific assignment
const assignment = await assignmentService.getAssignmentById('1');

// Create assignment
const newAssignment = await assignmentService.createAssignment({
  workoutId: '1',
  athleteId: '2',
  dueDate: '2024-05-13'
});

// Update assignment
const updated = await assignmentService.updateAssignment('1', {
  status: 'Completed',
  score: 95
});

// Delete assignment
await assignmentService.deleteAssignment('1');
```

## ❌ Error Handling

### Error Structure
```javascript
// Backend returns errors in this format:
{
  statusCode: 400,
  message: 'Invalid email format',
  errors: {
    email: ['Email is invalid']
  }
}
```

### Frontend Error Handling
```javascript
try {
  await authService.athleteLogin(credentials);
} catch (error) {
  // Access error message
  const message = error.response?.data?.message || 'Login failed';
  setError(message);
  
  // Access HTTP status
  const status = error.response?.status; // 400, 401, 500, etc.
  
  // Access specific field errors (if available)
  const fieldErrors = error.response?.data?.errors;
}
```

**Implementation**: All pages use `try-catch` with error state management

## 📡 HTTP Status Codes

| Status | Meaning | Example |
|--------|---------|---------|
| 200 | OK - Success | GET, PUT requests |
| 201 | Created - Resource created | POST requests |
| 204 | No Content - Success (no response body) | DELETE requests |
| 400 | Bad Request - Invalid data | Invalid email format |
| 401 | Unauthorized - Not authenticated | No valid token |
| 403 | Forbidden - No permission | Athlete trying to create WOD |
| 404 | Not Found - Resource doesn't exist | WOD with ID not found |
| 500 | Server Error | Database connection failed |

## 🔄 Request/Response Flow

### Successful WOD Creation
```
┌─ Frontend ─────────────────────────┐
│                                     │
│  User clicks "Create WOD"          │
│  Form data validated               │
│  Calls: wodService.createWOD()     │
│                                     │
└────────────────┬────────────────────┘
                 │
                 │ POST /api/wods
                 │ { name, description, exercises, difficulty }
                 │ headers: { withCredentials: true }
                 │
                 ▼
┌─ Backend (ASP.NET Core) ───────────┐
│                                     │
│  Receive POST request              │
│  Validate JWT token from cookie    │
│  Check user role (must be coach)   │
│  Validate request data             │
│  Save to database                  │
│  Return: 201 Created               │
│  { id, name, ... }                 │
│                                     │
└────────────────┬────────────────────┘
                 │
                 │ Response 201
                 │ { id, name, description, ... }
                 │
                 ▼
┌─ Frontend ─────────────────────────┐
│                                     │
│  Receive response                  │
│  Update local state                │
│  Show success message              │
│  Redirect to WOD list              │
│                                     │
└─────────────────────────────────────┘
```

## 🧪 Testing API Calls

### Using Browser DevTools

1. **Open Network Tab**
   - F12 → Network tab
   - Performs action that makes API call

2. **Inspect Request**
   - Click on the request (e.g., "wods")
   - See URL, method, headers, payload

3. **Check Response**
   - View Response tab
   - See returned data structure

4. **Verify Cookies**
   - F12 → Application → Cookies
   - Should see JWT token in HTTP-only cookie

### Using Postman

1. **Add Request**
   - Method: POST
   - URL: http://localhost:5000/api/auth/athlete-login
   - Body: `{ "email": "athlete@example.com", "password": "Password123" }`

2. **Enable Cookie Handling**
   - Settings → General → Cookie handling

3. **Send Request**
   - View response and returned token

## 📚 Code Examples

### Complete Authentication Flow

```javascript
// Login
try {
  const response = await authService.athleteLogin({
    email: 'user@example.com',
    password: 'password123'
  });
  
  // Token stored in HTTP-only cookie by backend
  // No need to store manually
  
  // Verify login
  const user = await authService.getCurrentUser();
  console.log('Logged in as:', user.email);
  
  // Make API call
  const wods = await wodService.getAllWODs();
  console.log('WODs:', wods);
  
} catch (error) {
  console.error('Error:', error.response?.data?.message);
}

// Logout
await authService.logout();
```

### WOD Management Flow

```javascript
// Create WOD
const newWod = await wodService.createWOD({
  name: 'My Workout',
  description: 'Description here',
  exercises: ['Exercise 1', 'Exercise 2'],
  difficulty: 'Intermediate'
});

// Fetch all WODs
const allWods = await wodService.getAllWODs();

// Update WOD
await wodService.updateWOD(newWod.id, {
  name: 'Updated Name',
  description: 'Updated description'
});

// Delete WOD
await wodService.deleteWOD(newWod.id);
```

## 🔗 Related Files

- **API Service**: `src/services/apiService.js`
- **Pages using API**:
  - `src/pages/Login.jsx` - Authentication
  - `src/pages/Signup.jsx` - User registration
  - `src/pages/WODList.jsx` - Fetch and display WODs
  - `src/pages/WODDetail.jsx` - View and edit WOD
  - `src/pages/CreateWOD.jsx` - Create new WOD
- **Components using API**:
  - `src/components/Navigation.jsx` - Current user info

## 🚀 Performance Optimization

### Current Implementations
- Single API client instance (reused)
- Error caching to prevent repeated failed requests
- Loading states to prevent duplicate submissions
- Optimized API calls (no unnecessary refetches)

### Future Improvements
- API response caching
- Pagination for large WOD lists
- Lazy loading of images/data
- Request debouncing for search

---

**Last Updated**: May 2026
**API Version**: 1.0
