// src/hooks/useDebounce.js
// Custom hook implementing debouncing — one of the required advanced features.
//
// WHAT IS DEBOUNCING?
// When a user types quickly, we don't want to run expensive logic on EVERY
// keystroke. Debouncing waits until the user STOPS typing for `delay` ms,
// then fires once. This saves performance and prevents laggy UIs.
//
// Example: user types "react" (5 keystrokes) → debounce fires only ONCE.

import { useState, useEffect } from "react";

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after `delay` ms
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // CLEANUP: if value changes before delay is up, cancel the old timer.
    // This is the key mechanic — it resets the countdown on every keystroke.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
