import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Play, Square } from "lucide-react";

import {
  timerStarted,
  timerStopped,
} from "../../features/timer/timerSlice";

function TimerDisplay() {
  const dispatch = useDispatch();

  const subjects = useSelector((state) => state.subjects.items);
  const { running, startedAt, subjectId } = useSelector(
    (state) => state.timer
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState(
    subjects[0]?.id || ""
  );

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!subjects.some((subject) => subject.id === selectedSubjectId)) {
      setSelectedSubjectId(subjects[0]?.id || "");
    }
  }, [subjects, selectedSubjectId]);

  useEffect(() => {
    if (!running) {
      return;
    }

    const intervalId = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [running, startedAt]);

  const elapsedSeconds =
    running && startedAt
      ? Math.max(0, Math.floor((now - startedAt) / 1000))
      : 0;

  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  const formattedTime = [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");

  function handleStart() {
    if (!selectedSubjectId) {
      return;
    }

    setNow(Date.now());
    dispatch(timerStarted(selectedSubjectId));
  }

  function handleStop() {
    dispatch(
      timerStopped({
        startedAt,
        subjectId,
      })
    );
  }

  return (
    <section className="timer-section">
      <h2>Study Timer</h2>

      <p className="timer-description">
        Focus on one subject and track your study time.
      </p>

      <select
        value={running ? subjectId : selectedSubjectId}
        onChange={(event) => setSelectedSubjectId(event.target.value)}
        disabled={running || subjects.length === 0}
      >
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>

      <div className="timer-display">{formattedTime}</div>

      <p className="timer-status">
        {running ? "Study session in progress" : "Ready to study?"}
      </p>

      {running ? (
        <button className="timer-stop-button" onClick={handleStop}>
          <Square size={17} />
          Stop session
        </button>
      ) : (
        <button
          className="timer-start-button"
          onClick={handleStart}
          disabled={subjects.length === 0}
        >
          <Play size={17} />
          Start studying
        </button>
      )}
    </section>
  );
}

export default TimerDisplay;