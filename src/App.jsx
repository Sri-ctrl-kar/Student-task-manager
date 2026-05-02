// src/App.jsx
// ---------------------------------------------------------------------------
// App Component — the ROOT of the component tree
//
// This is where all the pieces come together:
//   1. useGameState() hook provides all state and actions
//   2. Sidebar shows player stats (left column)
//   3. Main area has a tab bar to switch between TaskList and Leaderboard
//   4. XPPopup appears on top when a task is completed
//
// COMPONENT TREE:
//   App
//   ├── Sidebar
//   ├── Main panel
//   │   ├── TaskList
//   │   │   ├── AddTask
//   │   │   └── TaskCard (×N)
//   │   └── Leaderboard
//   └── XPPopup
// ---------------------------------------------------------------------------

import React, { useState } from "react";
import Sidebar     from "./components/Sidebar";
import TaskList    from "./components/TaskList";
import Leaderboard from "./components/Leaderboard";
import XPPopup     from "./components/XPPopup";
import { useGameState } from "./hooks/useGameState";
import "./App.css";

function App() {
  // Pull everything we need from our custom hook
  const {
    tasks, totalXP, completedCount, streak, popup,
    level, xpPercent, earnedBadges,
    addTask, completeTask, deleteTask,
  } = useGameState();

  // Local state — which tab is currently active
  // "tasks" or "leaderboard"
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="app-wrapper">
      <div className="app-layout">

        {/* ── LEFT SIDEBAR ── */}
        <Sidebar
          level={level}
          totalXP={totalXP}
          xpPercent={xpPercent}
          completedCount={completedCount}
          taskCount={tasks.length}
          streak={streak}
          earnedBadges={earnedBadges}
        />

        {/* ── MAIN PANEL ── */}
        <main className="main-panel">

          {/* Top bar with title and tabs */}
          <div className="top-bar">
            <h1 className="app-title">⚔️ Quest Board</h1>
            <div className="tab-bar">
              {/* When clicked, setActiveTab updates state → re-render → tab changes */}
              <button
                className={`tab-btn ${activeTab === "tasks" ? "active" : ""}`}
                onClick={() => setActiveTab("tasks")}
              >
                Tasks
              </button>
              <button
                className={`tab-btn ${activeTab === "leaderboard" ? "active" : ""}`}
                onClick={() => setActiveTab("leaderboard")}
              >
                Leaderboard
              </button>
            </div>
          </div>

          {/* Tab content — conditionally render based on activeTab state */}
          <div className="tab-content">
            {activeTab === "tasks" ? (
              <TaskList
                tasks={tasks}
                onAdd={addTask}
                onComplete={completeTask}
                onDelete={deleteTask}
              />
            ) : (
              <Leaderboard
                playerXP={totalXP}
                playerStreak={streak}
              />
            )}
          </div>

        </main>
      </div>

      {/* XP popup — rendered outside the grid so it overlays everything */}
      <XPPopup
        visible={popup.visible}
        xp={popup.xp}
        message={popup.message}
      />
    </div>
  );
}

export default App;
