function TodoStats({ tasks }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="todo-stats">
      <div className="total">
        <p>Total Tasks</p>
        <h3>{totalTasks}</h3>
      </div>

      <div className="completed">
        <p>Completed</p>
        <h3>{completedTasks}</h3>
      </div>
    </div>
  );
}

export default TodoStats;