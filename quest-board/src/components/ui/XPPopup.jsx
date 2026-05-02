// src/components/ui/XPPopup.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { hidePopup } from "../../store/uiSlice";

export default function XPPopup() {
  const dispatch = useDispatch();
  const { visible, xp, taskText } = useSelector(s => s.ui.popup);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => dispatch(hidePopup()), 2600);
    return () => clearTimeout(t);
  }, [visible, dispatch]);

  if (!visible) return null;

  return (
    <div className="popup-animate fixed top-1/2 left-1/2 z-50 pointer-events-none
                    bg-gray-900 border-2 border-yellow-400 rounded-2xl px-10 py-7 text-center shadow-2xl"
         style={{ transform: "translate(-50%,-50%)" }}>
      <p className="font-head text-xl font-bold tracking-widest text-yellow-400">⚔️ QUEST COMPLETE!</p>
      <p className="text-gray-400 text-xs mt-1 italic truncate max-w-xs">"{taskText}"</p>
      <p className="font-head text-5xl font-bold text-green-400 my-2">+{xp} XP</p>
      <p className="text-gray-400 text-xs">Keep going, adventurer!</p>
    </div>
  );
}
