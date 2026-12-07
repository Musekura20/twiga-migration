import { configureStore } from "@reduxjs/toolkit";

import uiReducer from "../features/ui/uiSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";
import timerReducer from "../features/timer/timerSlice";
import sessionsReducer from "../features/sessions/sessionsSlice";
import authReducer from "../features/auth/authSlice";

// Load saved data from localStorage
function loadSavedData() {
  try {
    const savedData = localStorage.getItem("twiga-data");

    if (savedData) {
      return JSON.parse(savedData);
    }
  } catch (error) {
    console.error("Could not load saved data:", error);
  }

  return undefined;
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
  },

  preloadedState: loadSavedData(),
});

// Save important data whenever Redux state changes
store.subscribe(() => {
  const state = store.getState();

  const dataToSave = {
    tasks: state.tasks,
    subjects: state.subjects,
    sessions: state.sessions,
  };

  localStorage.setItem("twiga-data", JSON.stringify(dataToSave));
});
