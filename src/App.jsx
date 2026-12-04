import ThemeToggle from "./components/layout/ThemeToggle";
import { useThemeEffect } from "./hooks/useThemeEffect";

function App() {
  useThemeEffect();

  return (
    <main>
      <h1>Twiga Study Planner</h1>
      <p>Manage your tasks and study sessions.</p>

      <ThemeToggle />
    </main>
  );
}

export default App;