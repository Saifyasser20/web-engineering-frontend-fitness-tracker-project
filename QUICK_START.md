# 🚀 Quick Start Guide

## ⚡ 30 Seconds Setup

### Prerequisites
- Node.js installed
- Backend API running on `http://localhost:5000`
- SQL Server running (Docker)

### Start Frontend
```bash
cd fitness-tracker-frontend
npm install    # If not already done
npm run dev
```

**Open**: `http://localhost:5173`

---

## 📱 First-Time User Flow

1. **Home Page** (`http://localhost:5173`)
   - See welcome message and features
   - Click "Sign Up" or "Login"

2. **Sign Up** (`/signup`)
   - Choose role: Athlete or Coach
   - Fill in: First Name, Last Name, Email, Password
   - Click "Sign Up"

3. **Login** (`/login`)
   - Choose role: Same as signup
   - Enter: Email and Password
   - Click "Login"

4. **Home (Authenticated)**
   - See personalized welcome
   - Click "View WODs" to see workouts

5. **WOD List** (`/wods`)
   - See all available workouts
   - Click "View Details" for more info
   - Coaches can create/edit/delete

---

## 🔑 Default Test Accounts

### Athlete Account
```
Email: athlete@example.com
Password: Password123
Role: Athlete
```

### Coach Account
```
Email: coach@example.com
Password: Password123
Role: Coach
```

---

## 🛣️ Main Routes

| URL | Purpose | Auth Required |
|-----|---------|---------------|
| `/` | Home | No |
| `/login` | Login page | No |
| `/signup` | Create account | No |
| `/wods` | View workouts | Yes |
| `/wods/new` | Create WOD | Yes (Coach) |
| `/wods/:id` | View/edit WOD | Yes |

---

## 🎯 What You Can Do

### As an Athlete
- ✅ Sign up and login
- ✅ View list of workouts
- ✅ View workout details
- ❌ Cannot create/edit/delete

### As a Coach
- ✅ Sign up and login
- ✅ View list of workouts
- ✅ View workout details
- ✅ Create new workouts
- ✅ Edit existing workouts
- ✅ Delete workouts

---

## 🔧 Troubleshooting

### Backend not running?
```powershell
# Make sure backend is started
cd path/to/backend
dotnet run
```

### Port 5173 in use?
```bash
npm run dev -- --port 5174
```

### Clear browser cookies?
- Open DevTools (F12)
- Go to Application → Cookies
- Delete cookies for localhost

### Still having issues?
- Check browser console (F12)
- Check network tab for failed requests
- Verify backend URL in `apiService.js`

---

## 📝 Environment Config

Create `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎨 UI Features

- **Responsive Design**: Works on mobile and desktop
- **Dark Theme Compatible**: Adapts to system preferences
- **Loading States**: Spinners show during API calls
- **Error Messages**: Clear feedback on failures
- **Success Feedback**: Confirmation messages on actions

---

## 🔐 Security

- HTTP-only cookies (no XSS vulnerability)
- Role-based access control
- Password validation (min 6 characters)
- Automatic logout on token expiry

---

## 📚 Full Documentation

- **README.md** - Complete feature overview
- **SETUP_GUIDE.md** - Detailed setup instructions
- **API_INTEGRATION_GUIDE.md** - API documentation
- **PROJECT_SUMMARY.md** - Project breakdown

---

## ⏱️ Common Tasks

### Create a New WOD (Coach)
1. Login as Coach
2. Go to `/wods`
3. Click "Create New WOD" button
4. Fill form: Name, Description, Exercises, Difficulty
5. Click "Create WOD"

### View WOD Details
1. Go to `/wods`
2. Click "View Details" on any WOD card
3. See full information and exercises

### Edit WOD (Coach)
1. View WOD details
2. Click "Edit" button
3. Modify fields
4. Click "Save Changes"

### Delete WOD (Coach)
1. Go to `/wods` or view WOD details
2. Click "Delete" button
3. Confirm deletion

---

## 🔍 Quick Testing

### Test Happy Path
```
1. Sign up as Athlete
2. Go to /wods
3. View workout list
4. Click on a workout
5. See details
6. Logout
```

### Test Coach Features
```
1. Sign up as Coach
2. Go to /wods
3. Click "Create New WOD"
4. Create a workout
5. Edit it
6. Delete it
```

---

## 🚀 Next Steps

1. **Explore the Code**
   - Read components in `src/components/`
   - Read pages in `src/pages/`
   - Check API calls in `src/services/apiService.js`

2. **Make Changes**
   - Modify styling in CSS files
   - Update components and pages
   - Changes auto-reload with HMR

3. **Test Thoroughly**
   - Try all features
   - Test error cases
   - Verify on mobile

4. **Deploy**
   - Run `npm run build`
   - Deploy `dist/` folder
   - Update API URL for production

---

## 💡 Tips & Tricks

- Use browser DevTools (F12) to debug
- Check Network tab for API responses
- Use React DevTools extension for component inspection
- Set breakpoints in browser DevTools for debugging
- Use `console.log()` for quick debugging

---

## ❓ FAQ

**Q: How do I change the backend URL?**
A: Edit `API_BASE_URL` in `src/services/apiService.js`

**Q: How do I add more fields to forms?**
A: Add input in JSX, update state, include in API payload

**Q: Can I use this as a template?**
A: Yes! Clone and modify for your own projects

**Q: How do I deploy?**
A: Build with `npm run build`, deploy `dist/` folder to hosting

**Q: How do I handle authentication errors?**
A: Check error handling in component `try-catch` blocks

---

## 📞 Need Help?

- Check the full documentation files
- Review code comments
- Look at similar implementations
- Check browser console for errors
- Verify backend is running

---

**Ready to go!** 🎉

Start with `npm run dev` and explore the application!
