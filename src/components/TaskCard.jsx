// src/components/TaskCard.jsx
// ---------------------------------------------------------------------------
// TaskCard Component
// Renders a single task row with a complete button, category pill, XP badge,
// and a delete button.
//
// Props:
//   - task       : { id, text, category, done }
//   - onComplete : function(id) — called when user marks task done
//   - onDelete   : function(id) — called when user deletes the task
// ---------------------------------------------------------------------------

import React from "react";
import { XP_PER_CATEGORY } from "../data/gameData";
import "./TaskCard.css";

function TaskCard({ task, onComplete, onDelete }) {
  const xp = XP_PER_CATEGORY[task.category]; // Look up XP value for this category

  return (
    // Conditionally add the "done" class using a template literal + ternary
    <div className={`task-card ${task.done ? "done" : ""}`}>

      {/* Complete button — circle checkbox */}
      <button
        className={`complete-btn ${task.done ? "completed" : ""}`}
        onClick={() => onComplete(task.id)}
        disabled={task.done}
        aria-label="Mark task complete" // Accessibility attribute
      >
        {task.done ? "✓" : ""}
      </button>

      {/* Task text and metadata */}
      <div className="task-body">
        <p className="task-text">{task.text}</p>
        <div className="task-meta">
          {/* Category pill — CSS class changes colour based on category string */}
          <span className={`cat-pill cat-${task.category}`}>
            {task.category}
          </span>
          <span className="xp-reward">+{xp} XP</span>
        </div>
      </div>

      {/* Delete button */}
      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        ✕
      </button>

    </div>
  );
}

export default TaskCard;
