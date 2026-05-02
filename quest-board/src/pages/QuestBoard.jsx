// src/pages/QuestBoard.jsx
// Main task management page. Uses debounced search + filter + sort.

import React, { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { useDebounce } from "../hooks/useDebounce";
import TaskCard from "../components/ui/TaskCard";
import AddTaskModal from "../components/ui/AddTaskModal";

const SORT_OPTIONS = [
  { value: "newest",   label: "Newest First"  },
  { value: "oldest",   label: "Oldest First"  },
  { value: "priority", label: "Priority"      },
  { value: "xp",       label: "XP (High→Low)" },
];
const PRIORITY_ORDER = { high: 3, medium: 2, low: 1 };
const XP_MAP = { work: 30, health: 25, learning: 20, personal: 15 };
const MULT   = { high: 2, medium: 1.5, low: 1 };

export default function QuestBoard() {
  const tasks = useSelector(s => s.tasks.tasks);

  // Local state for search, filters, sort, modal
  const [rawSearch,  setRawSearch]  = useState("");
  const [category,   setCategory]   = useState("all");
  const [status,     setStatus]     = useState("all");
  const [sortBy,     setSortBy]     = useState("newest");
  const [showModal,  setShowModal]  = useState(false);

  // Debounce the search input — waits 300ms after user stops typing
  const search = useDebounce(rawSearch, 300);

  // useMemo caches the filtered+sorted array — only recomputes when deps change
  const displayed = useMemo(() => {
    let list = [...tasks];
    // Filter by search
    if (search)           list = list.filter(t => t.text.toLowerCase().includes(search.toLowerCase()));
    // Filter by category
    if (category !== "all") list = list.filter(t => t.category === category);
    // Filter by status
    if (status === "active")    list = list.filter(t => !t.done);
    if (status === "completed") list = list.filter(t =>  t.done);
    // Sort
    if (sortBy === "newest")   list.sort((a,b) => b.createdAt - a.createdAt);
    if (sortBy === "oldest")   list.sort((a,b) => a.createdAt - b.createdAt);
    if (sortBy === "priority") list.sort((a,b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority]);
    if (sortBy === "xp")       list.sort((a,b) => (XP_MAP[b.category]*MULT[b.priority]) - (XP_MAP[a.category]*MULT[a.priority]));
    return list;
  }, [tasks, search, category, status, sortBy]);

  const active    = displayed.filter(t => !t.done);
  const completed = displayed.filter(t =>  t.done);

  return (
    <div className="flex flex-col h-full">

      {/* ── Page Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-head text-3xl font-bold tracking-wide">⚔️ Quest Board</h2>
          <p className="text-gray-500 text-sm mt-0.5">
            {tasks.filter(t=>!t.done).length} active · {tasks.filter(t=>t.done).length} completed
          </p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary text-sm px-5 py-2.5">
          + New Quest
        </button>
      </div>

      {/* ── Search + Filters ── */}
      <div className="flex flex-wrap gap-3 mb-5">
        {/* Debounced search input */}
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
          <input className="input pl-9" placeholder="Search quests... (debounced)"
            value={rawSearch} onChange={e => setRawSearch(e.target.value)} />
        </div>

        {/* Category filter */}
        <select className="input w-auto text-sm" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="work">Work</option>
          <option value="health">Health</option>
          <option value="learning">Learning</option>
          <option value="personal">Personal</option>
        </select>

        {/* Status filter */}
        <select className="input w-auto text-sm" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>

        {/* Sort */}
        <select className="input w-auto text-sm" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* ── Task Sections ── */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-1">
        {/* Active */}
        <section>
          <p className="label mb-3">Active Quests ({active.length})</p>
          {active.length === 0
            ? <div className="text-center py-12 text-gray-600 border border-dashed border-gray-800 rounded-xl">
                <p className="text-3xl mb-2">🗺️</p>
                <p className="text-sm">No active quests match your filters.</p>
              </div>
            : <div className="space-y-2">
                {active.map(t => <TaskCard key={t.id} task={t} />)}
              </div>
          }
        </section>

        {/* Completed */}
        {completed.length > 0 && (
          <section>
            <p className="label mb-3">Completed ({completed.length})</p>
            <div className="space-y-2">
              {completed.map(t => <TaskCard key={t.id} task={t} />)}
            </div>
          </section>
        )}
      </div>

      {/* Modal */}
      {showModal && <AddTaskModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
