import { createSelector } from "@reduxjs/toolkit";

export const selectAllTasks = (state) => state.tasks.items;

export const selectTasksBySubject = (subjectId) =>
  createSelector(
    [selectAllTasks],
    (tasks) =>
      tasks.filter((task) => task.subjectId === subjectId)
  );

export const selectCompletedCount = createSelector(
  [selectAllTasks],
  (tasks) => tasks.filter((task) => task.done).length
);

export const selectOverdueTasks = createSelector(
  [selectAllTasks],
  (tasks) =>
    tasks.filter(
      (task) =>
        !task.done &&
        task.dueDate &&
        new Date(task.dueDate) < new Date()
    )
);