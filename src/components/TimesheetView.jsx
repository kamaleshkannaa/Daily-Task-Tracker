import React from "react";

export default function TimesheetView({ tasks }) {
  const done = tasks.filter((t) => t.completed);
  const pending = tasks.filter((t) => !t.completed);

  return (
    <div className="timesheet glass-subcard">
      <h2>📅 Daily Timesheet</h2>

      <section>
        <h3>✅ Completed</h3>
        {done.length ? (
          <ul>{done.map((t) => <li key={t.id}>{t.title}</li>)}</ul>
        ) : (
          <p>No tasks completed yet.</p>
        )}
      </section>

      <section>
        <h3>🕓 Pending</h3>
        {pending.length ? (
          <ul>{pending.map((t) => <li key={t.id}>{t.title}</li>)}</ul>
        ) : (
          <p>All tasks done 🎉</p>
        )}
      </section>
    </div>
  );
}
