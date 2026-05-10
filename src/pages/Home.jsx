import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { userStorage } from '../services/apiService';
import './Home.css';

export default function Home() {
  const [user, setUser] = useState(userStorage.get());

  useEffect(() => {
    const handleAuthChange = () =>
      setUser(userStorage.get());

    window.addEventListener(
      'authChange',
      handleAuthChange
    );

    return () =>
      window.removeEventListener(
        'authChange',
        handleAuthChange
      );
  }, []);

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Fitness Tracker</h1>

        <p>
          Your complete fitness management solution
        </p>
      </div>

      <div className="home-content">
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Workouts</h3>

            <p>
              Create and manage Workouts of the Day
              (WODs) for your fitness program
            </p>
          </div>

          <div className="feature-card">
            <h3>Assignments</h3>

            <p>
              Assign workouts to athletes and track
              their performance
            </p>
          </div>

          <div className="feature-card">
            <h3>Progress</h3>

            <p>
              Monitor athlete progress and manage
              coaching programs
            </p>
          </div>

          <div className="feature-card">
            <h3>Secure</h3>

            <p>
              JWT authentication with HTTP-only cookies
              for maximum security
            </p>
          </div>
        </div>

        <div className="home-cta">
          {!user ? (
            <>
              <h2>Get Started</h2>

              <div className="cta-buttons">
                <Link
                  to="/login"
                  className="btn btn-primary"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="btn btn-secondary"
                >
                  Sign Up
                </Link>

                <Link
                  to="/admin-login"
                  className="btn btn-secondary"
                >
                  Admin Login
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2>
                Welcome back, {user.fullName}!
              </h2>

              <p>
                You are logged in as a {user.role}
              </p>

              {user.role === 'Athlete' ? (
                <p>Athlete ID: {user.id}</p>
              ) : (
                <p>Coach ID: {user.id}</p>
              )}

              <div className="cta-buttons">
                <Link
                  to="/wods"
                  className="btn btn-primary"
                >
                  View WODs
                </Link>

                {user.role === 'Coach' && (
                  <>
                    <Link
                      to="/wods/new"
                      className="btn btn-secondary"
                    >
                      Create WOD
                    </Link>

                    <Link
                      to="/progress"
                      className="btn btn-secondary"
                    >
                      Coach Progress
                    </Link>
                  </>
                )}

                {user.role === 'Athlete' && (
                  <>
                    <Link
                      to="/assignments"
                      className="btn btn-secondary"
                    >
                      My Assignments
                    </Link>

                    <Link
                      to="/progress"
                      className="btn btn-secondary"
                    >
                      My Progress
                    </Link>
                  </>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}