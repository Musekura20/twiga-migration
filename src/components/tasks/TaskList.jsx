import { useContext, useMemo } from "react";
import { useSelector } from "react-redux";

import { AppContext } from "../../context/AppContext";
import {
  selectAllTasks,
  selectTasksBySubject,
} from "../../features/tasks/taskSelectors";

import TaskItem from "./TaskItem";

function TaskList({ selectedSubject }) {
  const { state, dispatch } = useContext(AppContext);

  const subjects = useSelector((store) => store.subjects.items);

  const taskSelector = useMemo(
    () =>
      selectedSubject ? selectTasksBySubject(selectedSubject) : selectAllTasks,
    [selectedSubject],
  );

  const tasks = useSelector(taskSelector);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(state.search.toLowerCase());

    const matchesFilter =
      state.filter === "all" ||
      (state.filter === "completed" && task.done) ||
      (state.filter === "pending" && !task.done);

    return matchesSearch && matchesFilter;
  });

  return (
    <section className="task-list-section">
      <h2>My Tasks</h2>

      <input
        type="search"
        placeholder="Search tasks..."
        value={state.search}
        onChange={(e) =>
          dispatch({
            type: "SET_SEARCH",
            value: e.target.value,
          })
        }
      />

      <select
        value={state.filter}
        onChange={(e) =>
          dispatch({
            type: "SET_FILTER",
            value: e.target.value,
          })
        }
      >
        <option value="all">All Tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <div className="task-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const subject = subjects.find((item) => item.id === task.subjectId);

            return (
              <TaskItem
                key={task.id}
                task={task}
                subjectName={subject?.name || "Unknown subject"}
              />
            );
          })
        ) : (
          <p className="empty-message">
            No tasks found. Add a new task to get started!
          </p>
        )}
      </div>
    </section>
  );
}

export default TaskList;
