import { createSelector } from "@reduxjs/toolkit";

export const selectAllSessions = (state) => state.sessions.items;

export const selectMinutesPerSubjectThisWeek = createSelector(
  [selectAllSessions, (state) => state.subjects.items],
  (sessions, subjects) => {
    const today = new Date();

    const startOfWeek = new Date(today);
    startOfWeek.setHours(0, 0, 0, 0);

    const daysSinceMonday = (startOfWeek.getDay() + 6) % 7;

    startOfWeek.setDate(startOfWeek.getDate() - daysSinceMonday);

    return subjects.map((subject) => {
      const totalSeconds = sessions
        .filter(
          (session) =>
            session.subjectId === subject.id &&
            session.startedAt >= startOfWeek.getTime()
        )
        .reduce(
          (total, session) => total + session.durationSeconds,
          0
        );

      return {
        ...subject,
        minutes: Math.floor(totalSeconds / 60),
      };
    });
  }
);