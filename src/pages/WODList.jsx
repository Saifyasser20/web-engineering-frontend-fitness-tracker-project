import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { wodService } from '../services/apiService';
import { userStorage } from '../services/apiService';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './WODList.css';

export default function WODList() {
  const [wods, setWods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = userStorage.get();

  useEffect(() => {
    fetchWODs();
  }, []);

  const fetchWODs = async () => {
    try {
      setLoading(true);
      const data = await wodService.getAllWODs();
      setWods(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch WODs. Make sure you are logged in.');
      setWods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this WOD?')) return;
    try {
      await wodService.deleteWOD(id);
      setWods(wods.filter((wod) => wod.id !== id));
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete WOD.');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="wod-list-container">
      <div className="wod-list-header">
        <h1>Workouts (WODs)</h1>
        {user?.role === 'Coach' && (
          <Link to="/wods/new" className="btn btn-create">
            + Create New WOD
          </Link>
        )}
      </div>

      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

      {wods.length === 0 ? (
        <div className="empty-state">
          <p>No WODs available yet.</p>
          {user?.role === 'Coach' && (
            <Link to="/wods/new" className="btn btn-primary">
              Create the first WOD
            </Link>
          )}
        </div>
      ) : (
        <div className="wod-grid">
          {wods.map((wod) => (
            <div key={wod.id} className="wod-card">
              <div className="wod-card-header">
                <h2>{wod.title}</h2>
                <span className="wod-date">
                  {new Date(wod.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="wod-meta">
                <span className="difficulty-badge">{wod.difficulty}</span>
                {wod.category && <span className="category-badge">{wod.category}</span>}
              </div>
              <p className="wod-description">{wod.description}</p>
              <div className="wod-card-actions">
                <Link to={`/wods/${wod.id}`} className="btn btn-small btn-primary">
                  View Details
                </Link>
                {user?.role === 'Coach' && (
                  <>
                    <Link to={`/wods/${wod.id}/edit`} className="btn btn-small btn-secondary">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(wod.id)}
                      className="btn btn-small btn-danger"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
