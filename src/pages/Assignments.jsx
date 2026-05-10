import { useState, useEffect } from 'react';
import { assignmentService } from '../services/apiService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './Assignments.css';

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [athleteId, setAthleteId] = useState('');
  const [inputId, setInputId] = useState('');
  const [updateForm, setUpdateForm] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('athleteId');
    if (saved) {
      setAthleteId(saved);
      setInputId(saved);
      fetchAssignments(saved);
    }
  }, []);

  const fetchAssignments = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const data = await assignmentService.getAthleteAssignments(id);
      setAssignments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load assignments.');
      setAssignments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadAssignments = (e) => {
    e.preventDefault();
    if (!inputId) return;
    localStorage.setItem('athleteId', inputId);
    setAthleteId(inputId);
    fetchAssignments(inputId);
  };

  const handleUpdateStatus = async (id, data) => {
    try {
      await assignmentService.updateAssignment(id, data);
      setAssignments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...data } : a))
      );
      setUpdateForm(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update assignment.');
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return '#22c55e';
      case 'in progress': return '#f59e0b';
      case 'pending': return '#6b7280';
      default: return '#6b7280';
    }
  };

  return (
    <div className="assignments-container">
      <h1>My Assignments</h1>

      <form onSubmit={handleLoadAssignments} className="athlete-id-form">
        <div className="form-group">
          <label htmlFor="athleteId">Your Athlete ID</label>
          <div className="input-row">
            <input
              type="number"
              id="athleteId"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              placeholder="Enter your Athlete ID"
              min="1"
              required
            />
            <button type="submit" className="btn btn-primary">
              Load Assignments
            </button>
          </div>
          <small>Enter your numeric Athlete ID to view your assigned workouts</small>
        </div>
      </form>

      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      {loading && <Loading />}

      {!loading && athleteId && (
        <>
          {assignments.length === 0 ? (
            <div className="empty-state">
              <p>No assignments found for Athlete ID: {athleteId}</p>
            </div>
          ) : (
            <div className="assignments-grid">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="assignment-card">
                  <div className="assignment-header">
                    <h2>{assignment.wodTitle}</h2>
                    <span
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(assignment.status) }}
                    >
                      {assignment.status}
                    </span>
                  </div>

                  <div className="assignment-meta">
                    <p><strong>Assigned:</strong> {new Date(assignment.assignedDate).toLocaleDateString()}</p>
                    <p><strong>Due:</strong> {new Date(assignment.dueDate).toLocaleDateString()}</p>
                    {assignment.notes && <p><strong>Notes:</strong> {assignment.notes}</p>}
                  </div>

                  {updateForm === assignment.id ? (
                    <UpdateStatusForm
                      assignment={assignment}
                      onSave={(data) => handleUpdateStatus(assignment.id, data)}
                      onCancel={() => setUpdateForm(null)}
                    />
                  ) : (
                    <button
                      className="btn btn-small btn-secondary"
                      onClick={() => setUpdateForm(assignment.id)}
                    >
                      Update Status
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function UpdateStatusForm({ assignment, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    dueDate: assignment.dueDate?.split('T')[0] || '',
    status: assignment.status || 'Pending',
    notes: assignment.notes || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="update-form">
      <div className="form-group">
        <label>Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value }))}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      <div className="form-group">
        <label>Due Date</label>
        <input
          type="date"
          value={formData.dueDate}
          onChange={(e) => setFormData((p) => ({ ...p, dueDate: e.target.value }))}
          required
        />
      </div>
      <div className="form-group">
        <label>Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
          rows="2"
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-small btn-primary">Save</button>
        <button type="button" className="btn btn-small btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
