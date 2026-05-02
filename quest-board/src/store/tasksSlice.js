// src/store/tasksSlice.js
// Redux Toolkit "slice" — manages ALL task state and game logic.
// createSlice bundles initialState + reducers + actions in one place.

import { createSlice } from "@reduxjs/toolkit";
import { XP_PER_CATEGORY, PRIORITY_MULTIPLIER, SAMPLE_TASKS } from "../data/gameData";

function loadLocal(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}

const initialState = {
  tasks:          loadLocal("qb_tasks",     SAMPLE_TASKS),
  totalXP:        loadLocal("qb_xp",        0),
  completedCount: loadLocal("qb_completed", 0),
  streak:         loadLocal("qb_streak",    3),
  // UI filters (stored in Redux so every page sees them)
  searchQuery:    "",
  filterCategory: "all",
  filterStatus:   "all",
  sortBy:         "newest",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // ADD TASK — adds a new task object to the array
    addTask(state, action) {
      const { text, category, priority } = action.payload;
      state.tasks.push({
        id:        Date.now(),
        text:      text.trim(),
        category,
        priority,
        done:      false,
        createdAt: Date.now(),
      });
      localStorage.setItem("qb_tasks", JSON.stringify(state.tasks));
    },

    // COMPLETE TASK — marks done, calculates XP (base × priority multiplier)
    completeTask(state, action) {
      const task = state.tasks.find(t => t.id === action.payload);
      if (!task || task.done) return;
      task.done   = true;
      task.doneAt = Date.now();
      const xp = Math.round(XP_PER_CATEGORY[task.category] * PRIORITY_MULTIPLIER[task.priority]);
      state.totalXP        += xp;
      state.completedCount += 1;
      state.streak          = Math.max(state.streak, 1);
      localStorage.setItem("qb_tasks",     JSON.stringify(state.tasks));
      localStorage.setItem("qb_xp",        JSON.stringify(state.totalXP));
      localStorage.setItem("qb_completed", JSON.stringify(state.completedCount));
      localStorage.setItem("qb_streak",    JSON.stringify(state.streak));
    },

    // DELETE TASK
    deleteTask(state, action) {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      localStorage.setItem("qb_tasks", JSON.stringify(state.tasks));
    },

    // FILTER / SEARCH ACTIONS
    setSearch(state, action)         { state.searchQuery    = action.payload; },
    setFilterCategory(state, action) { state.filterCategory = action.payload; },
    setFilterStatus(state, action)   { state.filterStatus   = action.payload; },
    setSortBy(state, action)         { state.sortBy         = action.payload; },
  },
});

export const {
  addTask, completeTask, deleteTask,
  setSearch, setFilterCategory, setFilterStatus, setSortBy,
} = tasksSlice.actions;

export default tasksSlice.reducer;
