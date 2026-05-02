// src/components/Leaderboard.jsx
// ---------------------------------------------------------------------------
// Leaderboard Component
// Combines mock players with the real player's XP, sorts by XP, and renders
// a ranked list with medal colours for the top 3.
//
// Props:
//   - playerXP     : number — the real player's current XP
//   - playerStreak : number — the real player's streak
// ---------------------------------------------------------------------------

import React from "react";
import { MOCK_LEADERBOARD } from "../data/gameData";
import "./Leaderboard.css";

function Leaderboard({ playerXP, playerStreak }) {
  // Build the full player list: combine mock players + real player
  const allPlayers = [
    ...MOCK_LEADERBOARD, // Spread operator copies the mock array
    { id: "you", name: "You", xp: playerXP, streak: playerStreak, color: "#f7c948", isMe: true },
  ];

  // Sort descending by XP — Array.sort() with a comparator function
  // (b.xp - a.xp) returns positive if b is bigger, which puts b first
  const sorted = [...allPlayers].sort((a, b) => b.xp - a.xp);

  // Medal labels for top 3 positions
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="leaderboard">
      <p className="lb-title">🏆 Global Leaderboard</p>

      <div className="lb-list">
        {sorted.map((player, index) => (
          <div
            key={player.id}
            className={`lb-row ${player.isMe ? "lb-row--me" : ""}`}
          >
            {/* Rank — show medal for top 3, number for the rest */}
            <div className="lb-rank">
              {index < 3 ? medals[index] : `#${index + 1}`}
            </div>

            {/* Avatar circle — first two initials of the name */}
            <div
              className="lb-avatar"
              style={{ background: player.color + "33", color: player.color }}
              // Inline style used here because the colour comes from data (dynamic)
            >
              {player.name.slice(0, 2).toUpperCase()}
            </div>

            {/* Name & streak */}
            <div className="lb-info">
              <p className="lb-name">{player.name}{player.isMe ? " (You)" : ""}</p>
              <p className="lb-streak">🔥 {player.streak} day streak</p>
            </div>

            {/* XP total */}
            <div className="lb-xp">{player.xp} XP</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Leaderboard;
