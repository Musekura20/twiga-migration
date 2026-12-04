import { useDispatch } from "react-redux";
import { Check, Trash2 } from "lucide-react";

import {
  taskToggled,
  taskDeleted,
} from "../../features/tasks/tasksSlice";

function TaskItem({ task, subjectName }) {
  const dispatch = useDispatch();

  return (
    <article className={`task-item ${task.done ? "completed" : ""}`}>
      <div className="task-details">
        <h3>{task.title}</h3>

        <p>{subjectName}</p>

        {task.dueDate && (
          <small>Due: {task.dueDate}</small>
        )}
      </div>

      <div className="task-actions">
        <button
          onClick={() => dispatch(taskToggled(task.id))}
          aria-label="Toggle task completion"
        >
          <Check size={18} />
        </button>

        <button
          onClick={() => dispatch(taskDeleted(task.id))}
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default TaskItem;