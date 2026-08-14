function TodoItem({task, onToggle}) {

return(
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
        <button className="edit-btn">Edit</button>
        <button className="delete-btn">Delete</button>
    </div>
);

}

export default TodoItem;