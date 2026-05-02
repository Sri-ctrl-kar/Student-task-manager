// src/hooks/useGameSelectors.js
// Custom hook — computes derived game values from Redux state.
// Keeps components clean: they call this hook instead of doing the math themselves.

import { useSelector } from "react-redux";
import { LEVELS, BADGES } from "../data/gameData";

export function useGameSelectors() {
  const { totalXP, completedCount, streak } = useSelector(s => s.tasks);

  // Compute current level from XP
  let level = { levelNumber: 1, ...LEVELS[0] };
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVELS[i].min) { level = { levelNumber: i + 1, ...LEVELS[i] }; break; }
  }

  // XP progress within current level (percentage)
  const xpInLevel = totalXP - level.min;
  const xpNeeded  = level.max - level.min;
  const xpPercent = Math.min(100, Math.round((xpInLevel / xpNeeded) * 100));

  // Which badges has the player earned?
  const earnedBadgeIds = BADGES
    .filter(b => b.check({ totalXP, completedCount, streak }))
    .map(b => b.id);

  return { level, xpPercent, earnedBadgeIds, totalXP, completedCount, streak };
}
