import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import WODList from './pages/WODList';
import CreateWOD from './pages/CreateWOD';
import WODDetail from './pages/WODDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Assignments from './pages/Assignments';
import CreateAssignment from './pages/CreateAssignment';
import Progress from './pages/Progress';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/wods" element={<WODList />} />

            <Route path="/wods/new" element={<CreateWOD />} />

            <Route path="/wods/:id" element={<WODDetail />} />

            <Route path="/wods/:id/edit" element={<WODDetail />} />

            <Route path="/assignments" element={<Assignments />} />

            <Route
              path="/assignments/new"
              element={<CreateAssignment />}
            />

            <Route
              path="/progress"
              element={<Progress />}
            />

            <Route
              path="/admin-login"
              element={<AdminLogin />}
            />

            <Route
              path="/admin"
              element={<AdminDashboard />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;