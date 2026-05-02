// src/main.jsx — Entry point. Wraps the app in Redux Provider and renders to DOM.

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/index";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Provider makes the Redux store available to every component in the tree */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
