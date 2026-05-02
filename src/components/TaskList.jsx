// src/components/TaskList.jsx
// ---------------------------------------------------------------------------
// TaskList Component
// Splits tasks into "active" and "done" sections and renders TaskCard for each.
//
// Props:
//   - tasks      : array of task objects
//   - onComplete : function(id)
//   - onDelete   : function(id)
// ---------------------------------------------------------------------------

import React from "react";
import TaskCard from "./TaskCard";
import AddTask from "./AddTask";
import "./TaskList.css";

function TaskList({ tasks, onComplete, onDelete, onAdd }) {
  // Array.filter() returns a new array with only items that pass the test
  const activeTasks    = tasks.filter((t) => !t.done);
  const completedTasks = tasks.filter((t) => t.done);

  return (
    <div className="task-list-wrapper">

      {/* Add Task form at the top */}
      <AddTask onAdd={onAdd} />

      {/* Active tasks section */}
      <div className="task-section">
        <p className="section-heading">
          ⚔️ Active Quests
          <span className="count-badge">{activeTasks.length}</span>
        </p>

        {/* Conditional rendering — show different UI based on list length */}
        {activeTasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🗺️</span>
            <p>No active quests — add one above!</p>
          </div>
        ) : (
          <div className="task-cards">
            {/* .map() transforms each task object into a TaskCard component */}
            {activeTasks.map((task) => (
              // key prop is required when rendering lists — helps React track changes
              <TaskCard
                key={task.id}
                task={task}
                onComplete={onComplete}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Completed tasks section — only shown if there are any */}
      {completedTasks.length > 0 && (
        <div className="task-section">
          <p className="section-heading">
            ✅ Completed
            <span className="count-badge">{completedTasks.length}</span>
          </p>
          <div className="task-cards">
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onComplete={onComplete}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default TaskList;
