import React, { useState, useEffect } from "react";

export default function ActivityTracker({ tasks }) {
  const [minutes, setMinutes] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setMinutes((m) => m + 1), 60000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="activity-tracker glass-subcard">
      <h3>📊 Productivity Overview</h3>
      <p>Active time: <strong>{minutes}</strong> min</p>
      <p>
        Completed:{" "}
        <strong>{tasks.filter((t) => t.completed).length}</strong> /{" "}
        {tasks.length}
      </p>
    </div>
  );
}
