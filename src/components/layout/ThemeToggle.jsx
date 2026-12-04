import { useDispatch, useSelector } from "react-redux";
import { Sun, Moon } from "lucide-react";
import { themeToggled } from "../../features/ui/uiSlice";

function ThemeToggle() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  return (
    <button onClick={() => dispatch(themeToggled())}>
      {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      {theme === "light" ? "Dark mode" : "Light mode"}
    </button>
  );
}

export default ThemeToggle;