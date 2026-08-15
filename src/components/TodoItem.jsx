function TodoItem({ task, onToggle, onEdit, onDelete }) {

  return (
    <div className="todo-item">
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span className="task-title">
        {task.title}
      </span>

      <button
        className="edit-btn"
        onClick={() => onEdit(task.id)}
      >
        Edit
      </button>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;