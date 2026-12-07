import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import {
  selectAllTasks,
  selectTasksBySubject,
} from "../../features/tasks/taskSelectors";

import TaskItem from "./TaskItem";

function getFilterFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const filter = params.get("filter");

  if (["all", "pending", "completed"].includes(filter)) {
    return filter;
  }

  return "all";
}

function TaskList({ selectedSubject }) {
  const subjects = useSelector((store) => store.subjects.items);

  const taskSelector = useMemo(
    () =>
      selectedSubject
        ? selectTasksBySubject(selectedSubject)
        : selectAllTasks,
    [selectedSubject]
  );

  const tasks = useSelector(taskSelector);

  // Search state
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter state comes from the URL
  const [filter, setFilter] = useState(getFilterFromUrl);

  // Wait 300ms after typing before applying the search
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchTerm(searchInput);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchInput]);

  // Update filter when the browser back/forward buttons are used
  useEffect(() => {
    function handlePopState() {
      setFilter(getFilterFromUrl());
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  function handleFilterChange(event) {
    const newFilter = event.target.value;

    setFilter(newFilter);

    const url = new URL(window.location.href);

    if (newFilter === "all") {
      url.searchParams.delete("filter");
    } else {
      url.searchParams.set("filter", newFilter);
    }

    window.history.pushState({}, "", url);
  }

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase().trim());

      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && task.done) ||
        (filter === "pending" && !task.done);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchTerm, filter]);

  return (
    <section className="task-list-section">
      <h2>My Tasks</h2>

      <input
        type="search"
        placeholder="Search tasks..."
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
      />

      <select value={filter} onChange={handleFilterChange}>
        <option value="all">All Tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <div className="task-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const subject = subjects.find(
              (item) => item.id === task.subjectId
            );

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
