import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { wodService, userStorage } from '../services/apiService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './WODDetail.css';

export default function WODDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [wod, setWod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: '',
  });
  const user = userStorage.get();

  useEffect(() => {
    fetchWOD();
  }, [id]);

  const fetchWOD = async () => {
    try {
      setLoading(true);
      const data = await wodService.getWODById(id);
      setWod(data);
      setFormData({
        title: data.title || '',
        description: data.description || '',
        category: data.category || '',
        difficulty: data.difficulty || 'Intermediate',
      });
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch WOD');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        difficulty: formData.difficulty,
      };
      await wodService.updateWOD(id, payload);
      setWod({ ...wod, ...payload });
      setIsEditing(false);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update WOD');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this WOD?')) return;
    try {
      await wodService.deleteWOD(id);
      navigate('/wods');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete WOD');
    }
  };

  if (loading) return <Loading />;

  if (!wod) {
    return (
      <div className="wod-detail-container">
        <ErrorMessage message={error || 'WOD not found'} />
        <Link to="/wods" className="btn btn-primary">Back to WODs</Link>
      </div>
    );
  }

  return (
    <div className="wod-detail-container">
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      {!isEditing ? (
        <div className="wod-detail-view">
          <div className="detail-header">
            <h1>{wod.title}</h1>
            <span className="difficulty-badge">{wod.difficulty}</span>
          </div>

          <div className="detail-meta">
            {wod.category && <p><strong>Category:</strong> {wod.category}</p>}
            <p><strong>Created:</strong> {new Date(wod.createdAt).toLocaleDateString()}</p>
          </div>

          <div className="detail-description">
            <h2>Description</h2>
            <p>{wod.description}</p>
          </div>

          <div className="detail-actions">
            {user?.role === 'Coach' && (
              <>
                <button onClick={() => setIsEditing(true)} className="btn btn-secondary">
                  Edit
                </button>
                <button onClick={handleDelete} className="btn btn-danger">
                  Delete
                </button>
              </>
            )}
            <Link to="/wods" className="btn btn-primary">
              Back to WODs
            </Link>
          </div>
        </div>
      ) : (
        <div className="wod-detail-edit">
          <h1>Edit WOD</h1>
          <form onSubmit={handleUpdate} className="wod-form">
            <div className="form-group">
              <label htmlFor="title">WOD Title</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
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

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Save Changes</button>
              <button type="button" onClick={() => setIsEditing(false)} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
