import { useState } from 'react';
import { authService } from '../services/apiService';
import './Admin.css';

export default function AdminDashboard() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState('');

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      setError('');

      setSuccess('');

      await authService.coachSignup(formData);

      setSuccess(
        'Coach account created successfully!'
      );

      setFormData({
        fullName: '',
        email: '',
        password: '',
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to create coach account.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h1>Admin Dashboard</h1>

        <p>
          Create coach accounts for the fitness
          system
        </p>

        {success && (
          <div className="admin-success">
            {success}
          </div>
        )}

        {error && (
          <div className="admin-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Coach Full Name</label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Coach Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="admin-btn"
            disabled={loading}
          >
            {loading
              ? 'Creating Coach...'
              : 'Create Coach Account'}
          </button>
        </form>
      </div>
    </div>
  );
}