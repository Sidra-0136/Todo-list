import React, { useState } from "react";

function TodoForm({ onAddTask }) {

  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    onAddTask(task);
    setTask("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="What do you need to do?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button className="add-btn" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TodoForm;