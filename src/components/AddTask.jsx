// src/components/AddTask.jsx
// ---------------------------------------------------------------------------
// AddTask Component
// A controlled form for adding new tasks.
//
// KEY CONCEPT — Controlled Inputs:
//   In React, form inputs are "controlled" when their value is stored in state
//   and updated via onChange. This gives React full control over the input
//   (instead of the DOM managing it).
//
// Props:
//   - onAdd : function(text, category) — called when user submits a task
// ---------------------------------------------------------------------------

import React, { useState } from "react";
import { XP_PER_CATEGORY } from "../data/gameData";
import "./AddTask.css";

function AddTask({ onAdd }) {
  // Local state just for this form — lives inside this component only
  const [inputText, setInputText]     = useState("");
  const [category, setCategory]       = useState("work");

  // Called when the user clicks "Add Quest" or presses Enter
  function handleSubmit() {
    if (!inputText.trim()) return; // Don't submit empty input
    onAdd(inputText, category);    // Pass data up to parent via the onAdd prop
    setInputText("");               // Clear the input after adding
  }

  // Allow pressing Enter key to submit
  function handleKeyDown(e) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div className="add-task-container">

      {/* Controlled text input — value always matches inputText state */}
      <input
        className="task-input"
        type="text"
        placeholder="Describe your next quest..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)} // Update state on every keystroke
        onKeyDown={handleKeyDown}
      />

      {/* Category dropdown — also a controlled input */}
      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {/* Object.entries converts { work: 30, ... } into [["work", 30], ...] */}
        {Object.entries(XP_PER_CATEGORY).map(([cat, xp]) => (
          <option key={cat} value={cat}>
            {/* Capitalise first letter with toUpperCase() + slice() */}
            {cat.charAt(0).toUpperCase() + cat.slice(1)} (+{xp} XP)
          </option>
        ))}
      </select>

      <button className="add-btn" onClick={handleSubmit}>
        + Add Quest
      </button>

    </div>
  );
}

export default AddTask;
