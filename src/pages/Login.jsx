import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService, userStorage } from '../services/apiService';
import ErrorMessage from '../components/ErrorMessage';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();

  const [userType, setUserType] = useState('athlete');

  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!credentials.email || !credentials.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await authService.login({
        ...credentials,
        role: userType === 'athlete' ? 'Athlete' : 'Coach',
      });

      userStorage.store({
        id: response.id,
        role: response.role,
        fullName: response.fullName,
        email: response.email,
      });

      window.dispatchEvent(new Event('authChange'));

      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>

        <div className="user-type-selector">
          <button
            className={`type-btn ${userType === 'athlete' ? 'active' : ''}`}
            onClick={() => setUserType('athlete')}
            type="button"
          >
            Athlete
          </button>

          <button
            className={`type-btn ${userType === 'coach' ? 'active' : ''}`}
            onClick={() => setUserType('coach')}
            type="button"
          >
            Coach
          </button>
        </div>

        {error && (
          <ErrorMessage
            message={error}
            onClose={() => setError(null)}
          />
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-large"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-link">
          <p>
            Don&apos;t have an account?{' '}
            <Link to="/signup">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}