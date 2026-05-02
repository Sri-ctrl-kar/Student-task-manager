// src/pages/Badges.jsx
// Displays all badges — locked and unlocked. Shows progress toward each one.

import React from "react";
import { useGameSelectors } from "../hooks/useGameSelectors";
import { BADGES } from "../data/gameData";

export default function Badges() {
  const { earnedBadgeIds, totalXP, completedCount, streak } = useGameSelectors();

  return (
    <div className="h-full overflow-y-auto pr-1">
      <div className="mb-6">
        <h2 className="font-head text-3xl font-bold tracking-wide mb-1">🏅 Badge Collection</h2>
        <p className="text-gray-500 text-sm">
          {earnedBadgeIds.length} of {BADGES.length} badges earned
        </p>
      </div>

      {/* Progress bar */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400 font-semibold">Collection Progress</span>
          <span className="text-yellow-400 font-bold">{earnedBadgeIds.length}/{BADGES.length}</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-brand to-yellow-400 rounded-full transition-all duration-700"
               style={{ width: `${(earnedBadgeIds.length/BADGES.length)*100}%` }} />
        </div>
      </div>

      {/* Badge grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BADGES.map(badge => {
          const earned = earnedBadgeIds.includes(badge.id);
          return (
            <div key={badge.id}
              className={`bg-gray-900 border rounded-xl p-5 flex items-center gap-4 transition-all duration-300
                          ${earned
                            ? "border-yellow-500/40 shadow-lg shadow-yellow-500/5"
                            : "border-gray-800 opacity-50 grayscale"}`}>
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0
                               ${earned ? "bg-yellow-500/15" : "bg-gray-800"}`}>
                {earned ? badge.icon : "🔒"}
              </div>
              <div>
                <p className={`font-head font-bold text-base ${earned ? "text-white" : "text-gray-500"}`}>
                  {badge.label}
                </p>
                <p className="text-gray-500 text-xs mt-0.5">{badge.desc}</p>
                {earned && (
                  <span className="inline-block mt-1.5 text-xs font-bold text-green-400 bg-green-400/10
                                   px-2 py-0.5 rounded-full">✓ Unlocked</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats used by badges */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { label:"Tasks Done", value:completedCount },
          { label:"Total XP",   value:totalXP        },
          { label:"Streak",     value:`${streak}d`   },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <p className="font-head text-2xl font-bold text-yellow-400">{s.value}</p>
            <p className="text-gray-500 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
