import React, { useState, useEffect } from "react";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import ActivityTracker from "./components/ActivityTracker";
import TimesheetView from "./components/TimesheetView";
import { getTasks, saveTasks } from "./services/storage";
import { showNotification } from "./services/notifier";
import bgImage from "./assets/Daily Task Tracker.png";
import "./styles.css";

export default function App() {
  const [tasks, setTasks] = useState(getTasks());
  const [showTimesheet, setShowTimesheet] = useState(false);

  useEffect(() => saveTasks(tasks), [tasks]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      tasks.forEach((task) => {
        if (
          task.reminder &&
          new Date(task.reminder).getHours() === now.getHours() &&
          new Date(task.reminder).getMinutes() === now.getMinutes() &&
          !task.notified
        ) {
          showNotification("Task Reminder", `⏰ ${task.title}`);
          task.notified = true;
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);
  const toggleTask = (id) =>
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <div
      className="app-wrapper"
      style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "40px 0",
      }}
    >
      <div className="app-container glass-card">
        <h1 className="main-title">🌤️ Daily Task Tracker</h1>
        <AddTaskForm onAdd={addTask} />

        <button
          className="switch-btn"
          onClick={() => setShowTimesheet(!showTimesheet)}
        >
          {showTimesheet ? "← Back to Tasks" : "View Timesheet →"}
        </button>

        {showTimesheet ? (
          <TimesheetView tasks={tasks} />
        ) : (
          <>
            <TaskList
              tasks={tasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
            <ActivityTracker tasks={tasks} />
          </>
        )}
      </div>
    </div>
  );
}
