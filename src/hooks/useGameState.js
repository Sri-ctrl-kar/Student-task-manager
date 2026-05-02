// src/hooks/useGameState.js
// ---------------------------------------------------------------------------
// Custom Hook — this is one of the most important React concepts in this project!
//
// A custom hook is just a normal JavaScript function that starts with "use"
// and uses other React hooks inside. It lets us pull complex logic OUT of
// components so they stay clean and readable.
//
// This hook manages ALL the game logic:
//   - Adding / completing / deleting tasks
//   - Calculating XP, levels, and streaks
//   - Checking which badges the player has earned
//   - Saving everything to localStorage (so data isn't lost on refresh)
// ---------------------------------------------------------------------------

import { useState, useEffect, useCallback } from "react";
import { XP_PER_CATEGORY, LEVELS, BADGES } from "../data/gameData";

// Helper: given a total XP number, return the matching level object
function getLevelFromXP(xp) {
  // Loop from the highest level downward, return the first one we qualify for
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].min) return { levelNumber: i + 1, ...LEVELS[i] };
  }
  return { levelNumber: 1, ...LEVELS[0] };
}

// Helper: work out which badges have been earned based on current state
function computeEarnedBadges(state) {
  return BADGES.filter((badge) => badge.check(state)).map((b) => b.id);
}

export function useGameState() {
  // ----- State declarations (useState hook) -----
  // useState returns [currentValue, setterFunction]
  // React re-renders the component whenever we call a setter

  const [tasks, setTasks] = useState(() => {
    // Lazy initialiser — runs once on mount, reads from localStorage
    // If nothing is saved, start with a few example tasks so the app isn't empty
    const saved = localStorage.getItem("gtm_tasks");
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, text: "Complete React component library", category: "work",     done: false, createdAt: Date.now() },
      { id: 2, text: "30 min workout session",           category: "health",   done: false, createdAt: Date.now() },
      { id: 3, text: "Watch useReducer tutorial",        category: "learning", done: false, createdAt: Date.now() },
      { id: 4, text: "Read for 20 minutes",              category: "personal", done: false, createdAt: Date.now() },
    ];
  });

  const [totalXP, setTotalXP] = useState(() => {
    const saved = localStorage.getItem("gtm_xp");
    return saved ? Number(saved) : 0;
  });

  const [completedCount, setCompletedCount] = useState(() => {
    const saved = localStorage.getItem("gtm_completed");
    return saved ? Number(saved) : 0;
  });

  // Streak is seeded at 3 so badges are partially demonstrable from the start
  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem("gtm_streak");
    return saved ? Number(saved) : 3;
  });

  // Popup state — controls the "Quest Complete!" animation
  const [popup, setPopup] = useState({ visible: false, xp: 0, message: "" });

  // ----- useEffect: save to localStorage whenever state changes -----
  // useEffect runs AFTER every render where its dependencies changed.
  // The dependency array [tasks, totalXP, ...] tells React WHEN to re-run.
  useEffect(() => {
    localStorage.setItem("gtm_tasks",     JSON.stringify(tasks));
    localStorage.setItem("gtm_xp",        String(totalXP));
    localStorage.setItem("gtm_completed", String(completedCount));
    localStorage.setItem("gtm_streak",    String(streak));
  }, [tasks, totalXP, completedCount, streak]);

  // ----- Derived values (computed, not stored in state) -----
  const level        = getLevelFromXP(totalXP);
  const earnedBadges = computeEarnedBadges({ totalXP, completedCount, streak });

  // XP progress within the current level (0–100%)
  const xpInLevel  = totalXP - level.min;
  const xpNeeded   = level.max - level.min;
  const xpPercent  = Math.min(100, Math.round((xpInLevel / xpNeeded) * 100));

  // ----- Actions — wrapped in useCallback so they don't re-create every render -----

  // Add a new task to the list
  const addTask = useCallback((text, category) => {
    if (!text.trim()) return; // Don't add empty tasks

    const newTask = {
      id:        Date.now(), // Simple unique ID using timestamp
      text:      text.trim(),
      category,
      done:      false,
      createdAt: Date.now(),
    };

    // Use functional form of setter: (prevState) => newState
    // This is safer than using `tasks` directly because React batches state updates
    setTasks((prev) => [...prev, newTask]); // Spread operator creates a new array
  }, []);

  // Mark a task as completed and award XP
  const completeTask = useCallback((taskId) => {
    // Find the task we're completing
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.done) return; // Guard clause — exit if already done

    const xpEarned = XP_PER_CATEGORY[task.category];

    // Update tasks array — map creates a NEW array (never mutate state directly!)
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: true } : t))
    );

    // Update XP and count
    setTotalXP((prev) => prev + xpEarned);
    setCompletedCount((prev) => prev + 1);
    setStreak((prev) => Math.max(prev, 1));

    // Show popup for 2.5 seconds then hide it
    setPopup({ visible: true, xp: xpEarned, message: task.text });
    setTimeout(() => setPopup({ visible: false, xp: 0, message: "" }), 2500);
  }, [tasks]);

  // Delete a task from the list
  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  // Return everything the components need
  return {
    // State
    tasks,
    totalXP,
    completedCount,
    streak,
    popup,
    // Derived
    level,
    xpPercent,
    earnedBadges,
    // Actions
    addTask,
    completeTask,
    deleteTask,
  };
}
