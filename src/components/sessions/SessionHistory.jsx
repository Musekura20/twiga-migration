import { useSelector } from "react-redux";

import { selectMinutesPerSubjectThisWeek } from "../../features/sessions/sessionSelectors";

function SessionHistory() {
  const sessions = useSelector((state) =>
    [...state.sessions.items].reverse()
  );

  const subjects = useSelector((state) => state.subjects.items);

  const weeklyStats = useSelector(selectMinutesPerSubjectThisWeek);

  function getSubjectName(subjectId) {
    const subject = subjects.find(
      (item) => item.id === subjectId
    );

    return subject ? subject.name : "Unknown subject";
  }

  function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0) {
      return `${remainingSeconds} seconds`;
    }

    return remainingSeconds > 0
      ? `${minutes} min ${remainingSeconds} sec`
      : `${minutes} min`;
  }

  return (
    <section className="session-history">
      <h2>This Week's Study Time</h2>

      <div className="weekly-stats">
        {weeklyStats.map((subject) => (
          <div className="weekly-stat-item" key={subject.id}>
            <span>{subject.name}</span>
            <strong>{subject.minutes} min</strong>
          </div>
        ))}

        {weeklyStats.length === 0 && (
          <p className="empty-message">No subjects available yet.</p>
        )}
      </div>

      <h2>Recent Study Sessions</h2>

      <div className="session-list">
        {sessions.map((session) => (
          <div className="session-item" key={session.id}>
            <div>
              <strong>{getSubjectName(session.subjectId)}</strong>
              <p>
                {new Date(session.startedAt).toLocaleString()}
              </p>
            </div>

            <span>{formatDuration(session.durationSeconds)}</span>
          </div>
        ))}

        {sessions.length === 0 && (
          <p className="empty-message">
            Your completed study sessions will appear here.
          </p>
        )}
      </div>
    </section>
  );
}

export default SessionHistory;