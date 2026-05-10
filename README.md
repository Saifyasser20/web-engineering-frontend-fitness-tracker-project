# Fitness Tracker Frontend

A React application for managing fitness workouts and assignments, connected to the Fitness Tracker Backend API.

## Features

- User Authentication (Athlete & Coach roles)
- Browse Workouts (WODs — Workout of the Day)
- Create, Read, Update, Delete WODs (Coach only)
- Assign WODs to Athletes (Coach only)
- View Assignments (Athlete)
- Role-based navigation
- HTTP-only cookie JWT authentication
- Error handling and loading states

## Application Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with role-based CTA |
| `/login` | Login | Login as Athlete or Coach |
| `/signup` | Signup | Create an Athlete or Coach account |
| `/wods` | WOD List | View all workouts |
| `/wods/new` | Create WOD | Coach creates a new WOD |
| `/wods/:id` | WOD Detail | View or edit a WOD |
| `/assignments` | Assignments | Athlete views their assignments |
| `/assignments/new` | Create Assignment | Coach assigns a WOD to an athlete |

## API Routes Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup/athlete` | Register athlete |
| POST | `/api/auth/signup/coach` | Register coach |
| POST | `/api/auth/login` | Login (athlete or coach) |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/wods` | Get all WODs |
| GET | `/api/wods/:id` | Get WOD by ID |
| POST | `/api/wods` | Create WOD (Coach) |
| PUT | `/api/wods/:id` | Update WOD (Coach) |
| DELETE | `/api/wods/:id` | Delete WOD (Coach) |
| GET | `/api/assignments/athlete/:id` | Get athlete's assignments |
| POST | `/api/assignments` | Create assignment (Coach) |
| PUT | `/api/assignments/:id` | Update assignment |

## Setup Instructions

### 1. Backend Setup

Clone and run the backend from: https://github.com/yussufsamir/web-engineering-project-1

```bash
# Make sure SQL Server / Docker is running, then:
dotnet run
```

The backend must be running on `http://localhost:5000` before starting the frontend.

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## Usage

### As a Coach
1. Sign up at `/signup` (select Coach)
2. Log in at `/login` (select Coach)
3. Create WODs at `/wods/new` — you will need your Coach ID (numeric)
4. Assign WODs to athletes at `/assignments/new` — you will need the athlete's numeric ID

### As an Athlete
1. Sign up at `/signup` (select Athlete)
2. Log in at `/login` (select Athlete)
3. View available WODs at `/wods`
4. View your assignments at `/assignments` — enter your Athlete ID

## Tech Stack

- React 19
- React Router v6
- Axios
- Vite
