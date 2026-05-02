// src/pages/Dashboard.jsx
// Analytics dashboard with Recharts charts — "Dashboard with charts" advanced feature.
// Uses: BarChart, PieChart, LineChart, AreaChart from recharts.

import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
  AreaChart, Area, CartesianGrid,
} from "recharts";
import { useGameSelectors } from "../hooks/useGameSelectors";
import { MOCK_LEADERBOARD } from "../data/gameData";

const CAT_COLORS = { work:"#7c6af7", health:"#3dd68c", learning:"#f7c948", personal:"#f76a6a" };
const XP_MAP     = { work:30, health:25, learning:20, personal:15 };
const MULT       = { high:2, medium:1.5, low:1 };

function StatCard({ icon, label, value, sub, color="text-yellow-400" }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{label}</p>
      </div>
      <p className={`font-head text-4xl font-bold ${color}`}>{value}</p>
      {sub && <p className="text-gray-500 text-xs mt-1">{sub}</p>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm shadow-xl">
      <p className="font-bold text-gray-200 mb-1">{label}</p>
      {payload.map((p,i) => (
        <p key={i} style={{color:p.color}}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const tasks = useSelector(s => s.tasks.tasks);
  const { level, xpPercent, totalXP, completedCount, streak, earnedBadgeIds } = useGameSelectors();

  // Category breakdown for bar chart
  const categoryData = useMemo(() => {
    return ["work","health","learning","personal"].map(cat => ({
      name:      cat.charAt(0).toUpperCase()+cat.slice(1),
      Completed: tasks.filter(t => t.category===cat && t.done).length,
      Active:    tasks.filter(t => t.category===cat && !t.done).length,
    }));
  }, [tasks]);

  // XP by category for pie chart
  const xpData = useMemo(() => {
    return ["work","health","learning","personal"].map(cat => ({
      name:  cat.charAt(0).toUpperCase()+cat.slice(1),
      value: tasks.filter(t=>t.category===cat && t.done)
                  .reduce((s,t) => s + Math.round(XP_MAP[cat]*MULT[t.priority]), 0),
    })).filter(d => d.value > 0);
  }, [tasks]);

  // Simulated XP over time (last 7 days)
  const xpTrendData = useMemo(() => {
    const days = [];
    for (let i=6; i>=0; i--) {
      const d = new Date(); d.setDate(d.getDate()-i);
      const label = d.toLocaleDateString("en",{weekday:"short"});
      const dayStart = new Date(d); dayStart.setHours(0,0,0,0);
      const dayEnd   = new Date(d); dayEnd.setHours(23,59,59,999);
      const earned   = tasks.filter(t => t.done && t.doneAt >= dayStart && t.doneAt <= dayEnd)
                            .reduce((s,t)=>s+Math.round(XP_MAP[t.category]*MULT[t.priority]),0);
      days.push({ day: label, XP: earned });
    }
    return days;
  }, [tasks]);

  // Leaderboard with real player
  const leaderboard = useMemo(() => {
    const all = [...MOCK_LEADERBOARD, { id:"you", name:"You", xp: totalXP, streak, color:"#f7c948", isMe:true }];
    return all.sort((a,b) => b.xp-a.xp);
  }, [totalXP, streak]);

  return (
    <div className="space-y-6 overflow-y-auto h-full pr-1">

      <div>
        <h2 className="font-head text-3xl font-bold tracking-wide mb-1">📊 Dashboard</h2>
        <p className="text-gray-500 text-sm">Your progress at a glance</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="⚡" label="Total XP"   value={totalXP}         sub={`${xpPercent}% to Lv.${level.levelNumber+1}`} />
        <StatCard icon="✅" label="Completed"   value={completedCount}  sub="quests done" color="text-green-400" />
        <StatCard icon="🔥" label="Streak"      value={`${streak}d`}    sub="day streak"  color="text-orange-400" />
        <StatCard icon="🏅" label="Badges"      value={earnedBadgeIds.length} sub={`of 6 earned`} color="text-purple-400" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Bar Chart — tasks per category */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <p className="font-head font-bold text-sm tracking-wide mb-4 text-gray-300">TASKS BY CATEGORY</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData} barCategoryGap="30%">
              <XAxis dataKey="name" tick={{fill:"#6b7280",fontSize:12}} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{fill:"rgba(255,255,255,0.03)"}} />
              <Bar dataKey="Completed" stackId="a" fill="#3dd68c" radius={[0,0,0,0]} />
              <Bar dataKey="Active"    stackId="a" fill="#374151" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart — XP distribution */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <p className="font-head font-bold text-sm tracking-wide mb-4 text-gray-300">XP DISTRIBUTION</p>
          {xpData.length === 0
            ? <div className="flex items-center justify-center h-48 text-gray-600 text-sm">
                Complete tasks to see XP breakdown
              </div>
            : <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={xpData} cx="50%" cy="50%" innerRadius={55} outerRadius={80}
                       dataKey="value" nameKey="name" paddingAngle={3}>
                    {xpData.map((entry,i) => (
                      <Cell key={i} fill={Object.values(CAT_COLORS)[i % 4]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{fontSize:12,color:"#9ca3af"}} />
                </PieChart>
              </ResponsiveContainer>
          }
        </div>
      </div>

      {/* Area Chart — XP trend */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <p className="font-head font-bold text-sm tracking-wide mb-4 text-gray-300">XP EARNED — LAST 7 DAYS</p>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={xpTrendData}>
            <defs>
              <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#7c6af7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#7c6af7" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="day" tick={{fill:"#6b7280",fontSize:12}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill:"#6b7280",fontSize:11}} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="XP" stroke="#7c6af7" fill="url(#xpGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Leaderboard */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <p className="font-head font-bold text-sm tracking-wide mb-4 text-gray-300">🏆 LEADERBOARD</p>
        <div className="space-y-2">
          {leaderboard.map((p, i) => (
            <div key={p.id}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl border transition-colors
                          ${p.isMe ? "border-yellow-500/40 bg-yellow-500/5" : "border-gray-800 bg-gray-800/40"}`}>
              <span className="font-head text-lg w-8 text-center text-gray-500">
                {i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`}
              </span>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                   style={{background:p.color+"22",color:p.color}}>
                {p.name.slice(0,2).toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{p.name}{p.isMe?" (You)":""}</p>
                <p className="text-gray-500 text-xs">🔥 {p.streak} streak</p>
              </div>
              <p className="font-head font-bold text-yellow-400">{p.xp} XP</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
