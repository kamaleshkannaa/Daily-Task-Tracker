// import React from "react";

// export default function TaskItem({ task, onToggle, onDelete }) {
//   return (
//     <div className={`task-item ${task.completed ? "completed" : ""}`}>
//       <div>
//         <input type="checkbox" checked={task.completed} onChange={onToggle} />
//         <span>{task.title}</span>
//       </div>

//       {task.reminder && (
//         <small className="reminder-time">
//           ⏰ {new Date(task.reminder).toLocaleString()}
//         </small>
//       )}

//       <button onClick={onDelete} className="delete-btn">
//         ❌
//       </button>
//     </div>
//   );
// }

import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <label className="task-label">
        <input type="checkbox" checked={task.completed} onChange={onToggle} />
        <span>{task.title}</span>
      </label>

      {task.reminder && (
        <span className="reminder">
          ⏰ {new Date(task.reminder).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
      )}

      <button onClick={onDelete} className="delete-btn">
        ✖
      </button>
    </div>
  );
}
