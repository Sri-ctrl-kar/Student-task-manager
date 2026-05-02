// src/store/uiSlice.js
// Manages global UI state: dark mode toggle, popup notification.

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  darkMode: true,   // Default to dark (game feel)
  popup:    { visible: false, xp: 0, taskText: "" },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleDarkMode(state) { state.darkMode = !state.darkMode; },
    showPopup(state, action) {
      state.popup = { visible: true, ...action.payload };
    },
    hidePopup(state) {
      state.popup = { visible: false, xp: 0, taskText: "" };
    },
  },
});

export const { toggleDarkMode, showPopup, hidePopup } = uiSlice.actions;
export default uiSlice.reducer;
