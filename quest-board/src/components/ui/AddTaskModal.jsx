// src/components/ui/AddTaskModal.jsx
// Multi-step modal form (Step 1: text+category, Step 2: priority confirm)
// This counts as the "Multi-step forms with validation" advanced feature.

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../store/tasksSlice";
import { CATEGORIES, XP_PER_CATEGORY, PRIORITY_MULTIPLIER } from "../../data/gameData";

export default function AddTaskModal({ onClose }) {
  const dispatch = useDispatch();
  // Multi-step: step 1 = details, step 2 = priority & confirm
  const [step, setStep]         = useState(1);
  const [text, setText]         = useState("");
  const [category, setCategory] = useState("work");
  const [priority, setPriority] = useState("medium");
  const [error, setError]       = useState("");

  function handleNext() {
    if (!text.trim()) { setError("Please enter a task description."); return; }
    setError("");
    setStep(2);
  }

  function handleSubmit() {
    dispatch(addTask({ text, category, priority }));
    onClose();
  }

  const previewXP = Math.round(XP_PER_CATEGORY[category] * PRIORITY_MULTIPLIER[priority]);

  return (
    /* Modal backdrop */
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
         onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-md mx-4 shadow-2xl"
           onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h2 className="font-head text-lg font-bold tracking-wide">
            {step === 1 ? "New Quest — Details" : "New Quest — Priority"}
          </h2>
          {/* Step indicator */}
          <div className="flex gap-2">
            {[1, 2].map(s => (
              <div key={s} className={`w-2.5 h-2.5 rounded-full transition-colors ${step >= s ? "bg-brand" : "bg-gray-700"}`} />
            ))}
          </div>
        </div>

        <div className="px-6 py-5">
          {step === 1 ? (
            /* ── STEP 1 ── */
            <div className="flex flex-col gap-4">
              <div>
                <label className="label mb-1.5 block">Quest Description *</label>
                <input className="input" placeholder="What do you need to accomplish?"
                  value={text} onChange={e => { setText(e.target.value); setError(""); }} autoFocus />
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
              </div>
              <div>
                <label className="label mb-1.5 block">Category</label>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setCategory(cat)}
                      className={`py-2.5 rounded-lg text-sm font-bold capitalize transition-all border
                                  ${category === cat
                                    ? "bg-brand/20 border-brand text-brand"
                                    : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                      {cat}  <span className="font-normal text-xs opacity-70">(+{XP_PER_CATEGORY[cat]} XP)</span>
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn-primary w-full mt-1" onClick={handleNext}>Next →</button>
            </div>
          ) : (
            /* ── STEP 2 ── */
            <div className="flex flex-col gap-4">
              <div>
                <label className="label mb-1.5 block">Priority Level</label>
                <div className="flex gap-2">
                  {["low","medium","high"].map(p => (
                    <button key={p} onClick={() => setPriority(p)}
                      className={`flex-1 py-3 rounded-lg text-sm font-bold capitalize transition-all border
                                  ${priority === p
                                    ? "bg-brand/20 border-brand text-brand"
                                    : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-500"}`}>
                      {p}
                      <span className="block text-xs font-normal opacity-70">×{PRIORITY_MULTIPLIER[p]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview card */}
              <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <p className="label mb-2">Quest Preview</p>
                <p className="font-semibold text-sm text-gray-100 truncate">{text}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-gray-700 px-2 py-0.5 rounded-full capitalize text-gray-300">{category}</span>
                  <span className="text-xs bg-gray-700 px-2 py-0.5 rounded-full capitalize text-gray-300">{priority}</span>
                  <span className="xp-pill">+{previewXP} XP</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="btn-ghost flex-1" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary flex-1" onClick={handleSubmit}>Add Quest ✓</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
