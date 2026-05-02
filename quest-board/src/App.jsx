// src/App.jsx
// Root component — sets up React Router routes and the main layout.
// All pages render inside the <main> area; Sidebar stays fixed on the left.

import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar    from "./components/ui/Sidebar";
import XPPopup    from "./components/ui/XPPopup";
import QuestBoard from "./pages/QuestBoard";
import Dashboard  from "./pages/Dashboard";
import Badges     from "./pages/Badges";
import LoginPage  from "./pages/LoginPage";

function ProtectedRoute({ isAuth, children }) {
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const darkMode = useSelector(s => s.ui.darkMode);
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('auth_status') === 'true'
  );
  
  const [username, setUsername] = useState(
    () => localStorage.getItem('auth_user') || ''
  );

  const handleLogin = (user) => {
    setIsAuthenticated(true);
    setUsername(user);
    localStorage.setItem('auth_status', 'true');
    localStorage.setItem('auth_user', user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    localStorage.removeItem('auth_status');
    localStorage.removeItem('auth_user');
  };

  // Apply or remove "dark" class on <html> for Tailwind's darkMode: "class" strategy
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden dark:bg-gray-950 bg-gray-50 dark:text-gray-100 text-gray-900 transition-colors duration-200">

        {/* Fixed left sidebar */}
        {isAuthenticated && <Sidebar username={username} onLogout={handleLogout} />}

        {/* Main scrollable area — offset by sidebar width (w-64 = 16rem) */}
        <main className={`flex-1 ${isAuthenticated ? 'ml-64' : ''} h-screen overflow-hidden flex flex-col`}>
          {/* Inner scrollable content with padding */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-8">
            <Routes>
              <Route path="/login" element={
                isAuthenticated ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />
              } />
              <Route path="/" element={
                <ProtectedRoute isAuth={isAuthenticated}>
                  <QuestBoard />
                </ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute isAuth={isAuthenticated}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/badges" element={
                <ProtectedRoute isAuth={isAuthenticated}>
                  <Badges />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </main>

        {/* Global popup — overlays everything */}
        <XPPopup />
      </div>
    </BrowserRouter>
  );
}
