import React, { useState } from "react";
import { generateUID } from "../utils/uid";

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [reminder, setReminder] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Enter a task!");
    const task = {
      id: generateUID(),
      title,
      reminder,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    onAdd(task);
    setTitle("");
    setReminder("");
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="datetime-local"
        value={reminder}
        onChange={(e) => setReminder(e.target.value)}
      />
      <button type="submit" className="gradient-btn">
        Add
      </button>
    </form>
  );
}
