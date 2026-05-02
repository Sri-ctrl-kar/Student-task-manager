// src/components/XPPopup.jsx
// ---------------------------------------------------------------------------
// XPPopup Component
// A brief animated popup that appears when the user completes a task.
// It's a "dumb" / presentational component — it receives everything via props
// and has no state of its own.
//
// Props:
//   - visible  : boolean — whether to show the popup
//   - xp       : number — how much XP was earned
//   - message  : string — the task name that was completed
// ---------------------------------------------------------------------------

import React from "react";
import "./XPPopup.css";

function XPPopup({ visible, xp, message }) {
  // If not visible, render nothing (return null = renders nothing in React)
  if (!visible) return null;

  return (
    <div className="xp-popup">
      <p className="popup-title">⚔️ QUEST COMPLETE!</p>
      <p className="popup-task">"{message}"</p>
      <p className="popup-xp">+{xp} XP</p>
      <p className="popup-sub">Keep going, adventurer!</p>
    </div>
  );
}

export default XPPopup;
