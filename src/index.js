// index.js
// This is the entry point of every React app.
// ReactDOM.render() mounts our App component into the <div id="root"> in public/index.html

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
