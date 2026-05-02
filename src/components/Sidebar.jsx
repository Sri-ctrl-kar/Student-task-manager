// src/components/Sidebar.jsx
// ---------------------------------------------------------------------------
// Sidebar Component
// Shows the player's avatar, level, XP bar, stats, streak, and badges.
//
// Props received from App.jsx:
//   - level          : object with levelNumber, name, emoji, min, max
//   - totalXP        : number
//   - xpPercent      : number (0-100)
//   - completedCount : number
//   - taskCount      : number (total tasks including incomplete)
//   - streak         : number
//   - earnedBadges   : array of badge IDs that are unlocked
// ---------------------------------------------------------------------------

import React from "react";
import { BADGES } from "../data/gameData";
import "./Sidebar.css";

function Sidebar({ level, totalXP, xpPercent, completedCount, taskCount, streak, earnedBadges }) {
  return (
    <aside className="sidebar">

      {/* ── Player Hero Section ── */}
      <div className="player-hero">
        {/* Avatar circle — shows the level emoji */}
        <div className="avatar">{level.emoji}</div>
        <p className="player-name">PLAYER ONE</p>
        {/* Template literal `${...}` to embed variables inside a string */}
        <span className="level-tag">Level {level.levelNumber} — {level.name}</span>
      </div>

      {/* ── XP Progress Bar ── */}
      <div className="xp-section">
        <div className="xp-labels">
          <span>XP Progress</span>
          <span>{totalXP} / {level.max}</span>
        </div>
        <div className="xp-bar-bg">
          {/* Inline style uses xpPercent to set the bar width dynamically */}
          <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
        </div>
      </div>

      {/* ── Stats Grid ── */}
      <div className="stats-grid">
        <StatBox value={completedCount}  label="Completed" />
        <StatBox value={taskCount}       label="Total Tasks" />
        <StatBox value={totalXP}         label="Total XP" />
        <StatBox value={earnedBadges.length} label="Badges" />
      </div>

      {/* ── Streak Box ── */}
      <div className="streak-box">
        <span className="streak-icon">🔥</span>
        <div>
          <div className="streak-num">{streak}</div>
          <div className="streak-label">Day Streak</div>
        </div>
      </div>

      {/* ── Badges ── */}
      <div className="badges-section">
        <p className="section-label">Badges</p>
        <div className="badges-grid">
          {/* Map over all badge definitions and render each one */}
          {BADGES.map((badge) => {
            const isEarned = earnedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`badge-item ${isEarned ? "earned" : "locked"}`}
                title={badge.description} // HTML tooltip on hover
              >
                <span className="badge-icon">{badge.icon}</span>
                <span className="badge-label">{badge.label}</span>
              </div>
            );
          })}
        </div>
      </div>

    </aside>
  );
}

// Small helper component — used 4 times in the stats grid above
// Breaking it out keeps the JSX clean and avoids repetition (DRY principle)
function StatBox({ value, label }) {
  return (
    <div className="stat-box">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default Sidebar;
