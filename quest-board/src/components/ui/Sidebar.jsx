// src/components/ui/Sidebar.jsx
// Left navigation sidebar — player stats + nav links.
// useNavigate and NavLink come from React Router.

import React from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode } from "../../store/uiSlice";
import { useGameSelectors } from "../../hooks/useGameSelectors";
import { BADGES } from "../../data/gameData";

const NAV = [
  { to: "/",          icon: "⚔️",  label: "Quest Board" },
  { to: "/dashboard", icon: "📊",  label: "Dashboard"   },
  { to: "/badges",    icon: "🏅",  label: "Badges"      },
];

export default function Sidebar({ username, onLogout }) {
  const dispatch = useDispatch();
  const darkMode = useSelector(s => s.ui.darkMode);
  const { level, xpPercent, totalXP, completedCount, streak, earnedBadgeIds } = useGameSelectors();

  return (
    <aside className="flex flex-col h-screen w-64 dark:bg-gray-900 bg-white border-r dark:border-gray-800 border-gray-200 fixed left-0 top-0 z-30 transition-colors duration-200">

      {/* Logo */}
      <div className="px-6 py-5 border-b dark:border-gray-800 border-gray-200">
        <h1 className="font-head text-2xl font-bold tracking-widest dark:text-white text-gray-900">
          QUEST<span className="text-brand">BOARD</span>
        </h1>
        <p className="dark:text-gray-500 text-gray-400 text-xs mt-0.5">Gamified Task Manager</p>
      </div>

      {/* Player Card */}
      <div className="px-4 py-4 border-b dark:border-gray-800 border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-brand/30 border-2 border-yellow-400
                          flex items-center justify-center text-2xl flex-shrink-0 uppercase">
            {username ? username.charAt(0) : level.emoji}
          </div>
          <div className="overflow-hidden">
            <p className="font-head font-bold text-sm tracking-wide dark:text-white text-gray-800 truncate uppercase">
              {username || "PLAYER ONE"}
            </p>
            <span className="text-xs bg-brand text-white px-2 py-0.5 rounded-full whitespace-nowrap">
              Lv.{level.levelNumber} {level.name}
            </span>
          </div>
        </div>
        {/* XP Bar */}
        <div className="mb-1 flex justify-between text-xs dark:text-gray-500 text-gray-500">
          <span>XP</span><span>{totalXP} / {level.max}</span>
        </div>
        <div className="h-2 dark:bg-gray-800 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand to-yellow-400 rounded-full transition-all duration-700"
               style={{ width: `${xpPercent}%` }} />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-1 px-4 py-3 border-b dark:border-gray-800 border-gray-200">
        {[
          { val: completedCount,    lbl: "Done"   },
          { val: streak,            lbl: "Streak" },
          { val: earnedBadgeIds.length, lbl: "Badges" },
        ].map(({ val, lbl }) => (
          <div key={lbl} className="dark:bg-gray-800 bg-gray-100 rounded-lg py-2 text-center">
            <div className="font-head text-lg font-bold text-yellow-400">{val}</div>
            <div className="dark:text-gray-500 text-gray-500 text-xs">{lbl}</div>
          </div>
        ))}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {NAV.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150
               ${isActive
                 ? "bg-brand/20 text-brand border-r-2 border-brand"
                 : "dark:text-gray-400 text-gray-500 dark:hover:bg-gray-800 hover:bg-gray-100 dark:hover:text-white hover:text-gray-900"}`
            }>
            <span className="text-base">{icon}</span> {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer Actions (Dark Mode & Logout) */}
      <div className="px-4 py-4 border-t dark:border-gray-800 border-gray-200 flex flex-col gap-2">
        <button onClick={() => dispatch(toggleDarkMode())}
          className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg
                     dark:text-gray-400 text-gray-600 dark:hover:bg-gray-800 hover:bg-gray-100 dark:hover:text-white hover:text-gray-900 text-sm font-semibold transition-all">
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-lg
                     text-red-500 hover:bg-red-500/10 dark:hover:bg-red-500/20 text-sm font-semibold transition-all">
          🚪 Logout
        </button>
      </div>

    </aside>
  );
}
