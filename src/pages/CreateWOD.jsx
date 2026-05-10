import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { wodService } from '../services/apiService';
import ErrorMessage from '../components/ErrorMessage';
import './CreateWOD.css';

export default function CreateWOD() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'Intermediate',
    coachId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.coachId) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        difficulty: formData.difficulty,
        coachId: parseInt(formData.coachId, 10),
      };

      const response = await wodService.createWOD(payload);
      setSuccess(true);

      setTimeout(() => {
        navigate(`/wods/${response.id || ''}`);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create WOD');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-wod-container">
      <h1>Create New WOD</h1>

      {success && (
        <div className="success-message">WOD created successfully! Redirecting...</div>
      )}

      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <form onSubmit={handleSubmit} className="wod-form">
        <div className="form-group">
          <label htmlFor="title">WOD Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g., Murph, Fran, etc."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe the WOD and its objectives"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
            <option value="">Select a category</option>
            <option value="Strength">Strength</option>
            <option value="Cardio">Cardio</option>
            <option value="HIIT">HIIT</option>
            <option value="CrossFit">CrossFit</option>
            <option value="Endurance">Endurance</option>
            <option value="Mobility">Mobility</option>
            <option value="Mixed">Mixed</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="difficulty">Difficulty Level</label>
          <select
            id="difficulty"
            name="difficulty"
            value={formData.difficulty}
            onChange={handleInputChange}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="coachId">Coach ID *</label>
          <input
            type="number"
            id="coachId"
            name="coachId"
            value={formData.coachId}
            onChange={handleInputChange}
            placeholder="Enter your Coach ID"
            required
            min="1"
          />
          <small>Enter the numeric ID of the coach creating this WOD</small>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create WOD'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/wods')}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
