import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignmentService, wodService } from '../services/apiService';
import ErrorMessage from '../components/ErrorMessage';
import Loading from '../components/Loading';
import './CreateAssignment.css';

export default function CreateAssignment() {
  const navigate = useNavigate();
  const [wods, setWods] = useState([]);
  const [loadingWods, setLoadingWods] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    athleteId: '',
    wodId: '',
    dueDate: '',
    status: 'Pending',
    notes: '',
  });

  useEffect(() => {
    fetchWODs();
  }, []);

  const fetchWODs = async () => {
    try {
      const data = await wodService.getAllWODs();
      setWods(Array.isArray(data) ? data : []);
    } catch {
      setError('Failed to load WODs list.');
    } finally {
      setLoadingWods(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.athleteId || !formData.wodId || !formData.dueDate) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const payload = {
        athleteId: parseInt(formData.athleteId, 10),
        wodId: parseInt(formData.wodId, 10),
        dueDate: formData.dueDate,
        status: formData.status,
        notes: formData.notes,
      };

      await assignmentService.createAssignment(payload);
      setSuccess(true);

      setTimeout(() => navigate('/wods'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create assignment.');
    } finally {
      setLoading(false);
    }
  };

  if (loadingWods) return <Loading />;

  return (
    <div className="create-assignment-container">
      <h1>Assign WOD to Athlete</h1>

      {success && (
        <div className="success-message">Assignment created successfully! Redirecting...</div>
      )}

      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      <form onSubmit={handleSubmit} className="assignment-form">
        <div className="form-group">
          <label htmlFor="athleteId">Athlete ID *</label>
          <input
            type="number"
            id="athleteId"
            name="athleteId"
            value={formData.athleteId}
            onChange={handleInputChange}
            placeholder="Enter Athlete's numeric ID"
            required
            min="1"
          />
          <small>Enter the numeric ID of the athlete to assign this WOD to</small>
        </div>

        <div className="form-group">
          <label htmlFor="wodId">Select WOD *</label>
          <select
            id="wodId"
            name="wodId"
            value={formData.wodId}
            onChange={handleInputChange}
            required
          >
            <option value="">-- Choose a WOD --</option>
            {wods.map((wod) => (
              <option key={wod.id} value={wod.id}>
                {wod.title} ({wod.difficulty})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date *</label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Optional notes for the athlete"
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Assigning...' : 'Create Assignment'}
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
