import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { authService, userStorage } from '../services/apiService';
import './Navigation.css';

export default function Navigation() {
  const navigate = useNavigate();
  const [user, setUser] = useState(userStorage.get());

  useEffect(() => {
    const handleAuthChange = () => setUser(userStorage.get());
    window.addEventListener('authChange', handleAuthChange);
    return () => window.removeEventListener('authChange', handleAuthChange);
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore logout errors
    } finally {
      userStorage.clear();
      setUser(null);
      window.dispatchEvent(new Event('authChange'));
      navigate('/');
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Fitness Tracker
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/wods" className="nav-link">WODs</Link>
          </li>

          {user?.role === 'Coach' && (
            <>
              <li className="nav-item">
                <Link to="/wods/new" className="nav-link">Create WOD</Link>
              </li>
              <li className="nav-item">
                <Link to="/assignments/new" className="nav-link">Assign WOD</Link>
              </li>
            </>
          )}

          {user?.role === 'Athlete' && (
            <li className="nav-item">
              <Link to="/assignments" className="nav-link">My Assignments</Link>
            </li>
          )}

          {user ? (
            <>
              <li className="nav-item">
                <span className="nav-user">
                  {user.email} ({user.role})
                </span>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-link logout-btn">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="nav-link">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
