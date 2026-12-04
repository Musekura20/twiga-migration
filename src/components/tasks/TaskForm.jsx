import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { taskAdded } from "../../features/tasks/tasksSlice";

function TaskForm() {
  const dispatch = useDispatch();

  const subjects = useSelector(
    (state) => state.subjects.items
  );

  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !subjectId) return;

    dispatch(
      taskAdded({
        title: title.trim(),
        subjectId,
        dueDate,
      })
    );

    setTitle("");
    setDueDate("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a Study Task</h2>

      <input
        type="text"
        placeholder="What do you need to study?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select
        value={subjectId}
        onChange={(e) => setSubjectId(e.target.value)}
        required
      >
        <option value="">Select a subject</option>

        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>

      <label htmlFor="dueDate">Due date</label>

      <input
        id="dueDate"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;