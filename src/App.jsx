import TimerDisplay from "./components/timer/TimerDisplay";
import SessionHistory from "./components/sessions/SessionHistory";
import { useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle, BookOpen } from "lucide-react";

import ThemeToggle from "./components/layout/ThemeToggle";
import SubjectList from "./components/subjects/SubjectList";
import TaskForm from "./components/tasks/TaskForm";
import TaskList from "./components/tasks/TaskList";

import { AppProvider } from "./context/AppContext";
import { useThemeEffect } from "./hooks/useThemeEffect";
import { selectCompletedCount } from "./features/tasks/taskSelectors";

import "./App.css";

function Dashboard() {
  useThemeEffect();

  const [selectedSubject, setSelectedSubject] = useState(null);

  const totalTasks = useSelector(
    (state) => state.tasks.items.length
  );

  const completedTasks = useSelector(selectCompletedCount);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="brand">
          <BookOpen size={28} />
          <div>
            <h1>Twiga</h1>
            <p>Your personal study planner</p>
          </div>
        </div>

        <ThemeToggle />
      </header>

      <section className="welcome-section">
        <div>
          <h2>Welcome to your study space!</h2>
          <p>Plan your studies. Track your progress. Reach your goals.</p>
        </div>

        <div className="stats">
          <div>
            <BookOpen size={20} />
            <strong>{totalTasks}</strong>
            <span>Total tasks</span>
          </div>

          <div>
            <CheckCircle size={20} />
            <strong>{completedTasks}</strong>
            <span>Completed</span>
          </div>
        </div>
      </section>

      <div className="dashboard-grid">
        <aside className="sidebar">
          <SubjectList
            selectedSubject={selectedSubject}
            onSelectSubject={setSelectedSubject}
          />
        </aside>

        <main className="main-content">
          <TaskForm />
          <TimerDisplay />

          <SessionHistory />
          <TaskList selectedSubject={selectedSubject} />
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

export default App;
