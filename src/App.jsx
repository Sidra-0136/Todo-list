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
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="app">
      <Header />

      {!currentUser ? (
        <Auth />
      ) : (
        <main className="main-content">
          <TodoForm onAddTask={addTask} />

          <TodoStats />

          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
            />
          ))}
        </main>
      )}

      <Footer />
    </div>
  );
}

export default App;
