// src/store/index.js
// Combines both slices into one Redux store.
// configureStore replaces the old createStore — includes Redux DevTools by default.

import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";
import uiReducer    from "./uiSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,   // state.tasks
    ui:    uiReducer,      // state.ui
  },
});
