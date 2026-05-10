import { useEffect, useState } from 'react';
import { assignmentService, userStorage } from '../services/apiService';
import './Progress.css';

export default function Progress() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = userStorage.get();

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      setLoading(true);

      let data = [];

        if (user.role === 'Athlete') {
        data = await assignmentService.getAthleteAssignments(user.id);
        } else {
        // Coach view
        const athletes = await fetch('/api/athletes', {
            credentials: 'include',
        }).then((res) => res.json());

        const allAssignments = [];

        for (const athlete of athletes) {
            try {
            const athleteAssignments =
                await assignmentService.getAthleteAssignments(athlete.id);

            allAssignments.push(...athleteAssignments);
            } catch {
            // ignore athletes with no assignments
            }
        }

        data = allAssignments;
        }

        setAssignments(Array.isArray(data) ? data : []);

      setAssignments(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load progress data.');
    } finally {
      setLoading(false);
    }
  };

  const completed = assignments.filter(
    (a) => a.status === 'Completed'
  ).length;

  const pending = assignments.filter(
    (a) => a.status === 'Pending'
  ).length;

  const inProgress = assignments.filter(
    (a) => a.status === 'In Progress'
  ).length;

  const completionRate =
    assignments.length > 0
      ? Math.round((completed / assignments.length) * 100)
      : 0;

  if (loading) {
    return (
      <div className="progress-container">
        <h1>Loading progress...</h1>
      </div>
    );
  }

  return (
    <div className="progress-container">
      <div className="progress-header">
        <h1>
        {user.role === 'Coach'
            ? 'Coach Dashboard Progress'
            : 'My Progress'}
        </h1>

        <p>
          Track your workout performance and completion stats
        </p>
      </div>

      {error && (
        <div className="progress-error">
          {error}
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <h2>{assignments.length}</h2>
          <p>Total Assignments</p>
        </div>

        <div className="stat-card completed">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card pending">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card progress">
          <h2>{inProgress}</h2>
          <p>In Progress</p>
        </div>
      </div>

      <div className="completion-section">
        <h2>Completion Rate</h2>

        <div className="progress-bar-wrapper">
          <div
            className="progress-bar-fill"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>

        <p>{completionRate}% completed</p>
      </div>

        {user.role === 'Coach' && (
        <div className="completion-section">
            <h2>Coach Insights</h2>

            <p>Total Athlete Assignments: {assignments.length}</p>

            <p>
            Completed Assignments: {completed}
            </p>

            <p>
            Active Assignments:{' '}
            {pending + inProgress}
            </p>
        </div>
        )}

      <div className="assignment-history">
        <h2>Workout History</h2>

        {assignments.length === 0 ? (
          <p>No assignments found.</p>
        ) : (
          assignments.map((assignment) => (
            <div
              className="history-card"
              key={assignment.id}
            >
              <div className="history-top">
                <h3>{assignment.wodTitle}</h3>

                <span
                  className={`status ${assignment.status
                    .toLowerCase()
                    .replace(' ', '-')}`}
                >
                  {assignment.status}
                </span>
              </div>

              <p>
                <strong>Assigned:</strong>{' '}
                {new Date(
                  assignment.assignedDate
                ).toLocaleDateString()}
              </p>

              <p>
                <strong>Due:</strong>{' '}
                {new Date(
                  assignment.dueDate
                ).toLocaleDateString()}
              </p>

              {assignment.notes && (
                <p>
                  <strong>Notes:</strong>{' '}
                  {assignment.notes}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}