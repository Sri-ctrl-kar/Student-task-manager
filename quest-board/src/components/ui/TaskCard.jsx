// src/components/ui/TaskCard.jsx
// Single task row. Uses useDispatch to fire Redux actions directly.

import React from "react";
import { useDispatch } from "react-redux";
import { completeTask, deleteTask } from "../../store/tasksSlice";
import { showPopup } from "../../store/uiSlice";
import { XP_PER_CATEGORY, PRIORITY_MULTIPLIER } from "../../data/gameData";

const CAT_COLORS = {
  work:     "bg-purple-900/40 text-purple-300",
  health:   "bg-green-900/40  text-green-300",
  learning: "bg-yellow-900/40 text-yellow-300",
  personal: "bg-red-900/40    text-red-300",
};
const PRI_COLORS = {
  low:    "bg-gray-700 text-gray-400",
  medium: "bg-blue-900/50 text-blue-300",
  high:   "bg-red-900/50  text-red-300",
};

export default function TaskCard({ task }) {
  const dispatch = useDispatch();

  function handleComplete() {
    if (task.done) return;
    // Calculate XP before dispatching (same formula as slice)
    const xp = Math.round(XP_PER_CATEGORY[task.category] * PRIORITY_MULTIPLIER[task.priority]);
    dispatch(completeTask(task.id));
    dispatch(showPopup({ xp, taskText: task.text }));
  }

  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200
                     ${task.done
                       ? "bg-gray-900/40 border-gray-800 opacity-50"
                       : "bg-gray-900 border-gray-800 hover:border-brand/40"}`}>

      {/* Complete button */}
      <button onClick={handleComplete} disabled={task.done}
        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0
                    text-xs font-bold transition-all duration-150
                    ${task.done
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-600 hover:border-green-400 hover:bg-green-400/10"}`}>
        {task.done ? "✓" : ""}
      </button>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm truncate ${task.done ? "line-through text-gray-500" : "text-gray-100"}`}>
          {task.text}
        </p>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${CAT_COLORS[task.category]}`}>
            {task.category}
          </span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${PRI_COLORS[task.priority]}`}>
            {task.priority}
          </span>
          <span className="xp-pill">
            +{Math.round(XP_PER_CATEGORY[task.category] * PRIORITY_MULTIPLIER[task.priority])} XP
          </span>
        </div>
      </div>

      {/* Delete */}
      <button onClick={() => dispatch(deleteTask(task.id))}
        className="text-gray-600 hover:text-red-400 text-sm px-2 py-1 rounded transition-colors flex-shrink-0">
        ✕
      </button>
    </div>
  );
}
