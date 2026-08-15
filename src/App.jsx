import { myDatabase } from "./supabase";
import { useState, useEffect } from "react";
import "./App.css";
import Auth from "./components/Auth";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoStats from "./components/TodoStats";
import TodoItem from "./components/TodoItem";
import Footer from "./components/Footer";

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  // Check if a user is already logged in
  useEffect(() => {
    myDatabase.auth.getSession().then(({ data }) => {
      setCurrentUser(data.session);
    });

    const {
      data: { subscription },
    } = myDatabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch tasks from Supabase
  const loadTasks = async () => {
    if (!currentUser) return;

    const { data, error } = await myDatabase
      .from("todos")
      .select("*")
      .eq("user_id", currentUser.user.id)
      .order("id", { ascending: false });

    if (error) {
      console.error("Error loading tasks:", error);
      return;
    }

    setTasks(data || []);
  };

  // Load tasks whenever the user logs in
  useEffect(() => {
    if (currentUser) {
      loadTasks();
    }
  }, [currentUser]);

  // Add a new task
  const addTask = async (taskTitle) => {
    const cleanTitle = taskTitle.trim();

    if (!cleanTitle || !currentUser) return;

    const { data, error } = await myDatabase
      .from("todos")
      .insert([
        {
          title: cleanTitle,
          completed: false,
          user_id: currentUser.user.id,
        },
      ])
      .select();

    if (error) {
      console.error("Error adding task:", error);
      alert("Could not add task.");
      return;
    }

    if (data) {
      setTasks((currentTasks) => [...currentTasks, data[0]]);
    }
  };

  // Toggle task completion
  const toggleTask = async (id) => {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  const newCompleted = !task.completed;

  const { error } = await myDatabase
    .from("todos")
    .update({ completed: newCompleted })
    .eq("id", id)
    .eq("user_id", currentUser.user.id);

  if (error) {
    console.error("Error updating task:", error);
    alert("Could not update task.");
    return;
  }

  setTasks((currentTasks) =>
    currentTasks.map((task) =>
      task.id === id
        ? { ...task, completed: newCompleted }
        : task
    )
  );
};

const deleteTask = async (id) => {
  const { error } = await myDatabase
    .from("todos")
    .delete()
    .eq("id", id)
    .eq("user_id", currentUser.user.id);

  if (error) {
    console.error("Error deleting task:", error);
    alert("Could not delete task.");
    return;
  }

  setTasks((currentTasks) =>
    currentTasks.filter((task) => task.id !== id)
  );
};

const editTask = async (id) => {
  const task = tasks.find((task) => task.id === id);

  if (!task) return;

  const newTitle = prompt("Edit your task:", task.title);

  if (newTitle === null) return;

  const cleanTitle = newTitle.trim();

  if (!cleanTitle) {
    alert("Please enter a task.");
    return;
  }

  const { error } = await myDatabase
    .from("todos")
    .update({ title: cleanTitle })
    .eq("id", id)
    .eq("user_id", currentUser.user.id);

  if (error) {
    console.error("Error editing task:", error);
    alert("Could not edit task.");
    return;
  }

  setTasks((currentTasks) =>
    currentTasks.map((task) =>
      task.id === id
        ? { ...task, title: cleanTitle }
        : task
    )
  );
};

const handleLogout = async () => {
  const { error } = await myDatabase.auth.signOut();

  if (error) {
    console.error("Error logging out:", error);
    alert("Could not log out.");
  }
};

  return (
    <div className="app">
      <Header onLogout={handleLogout} currentUser={currentUser} />

      {!currentUser ? (
        <Auth />
      ) : (
        <main className="main-content">
          <TodoForm onAddTask={addTask} />

          <TodoStats tasks={tasks} />

          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={deleteTask}
            />
          ))}
        </main>
      )}

      <Footer />
    </div>
  );
}

export default App;
