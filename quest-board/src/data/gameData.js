// src/data/gameData.js — All game constants. Change values here to re-tune the game.

export const XP_PER_CATEGORY = { work: 30, health: 25, learning: 20, personal: 15 };

export const CATEGORIES = ["work", "health", "learning", "personal"];

export const PRIORITY_MULTIPLIER = { low: 1, medium: 1.5, high: 2 };

export const LEVELS = [
  { min: 0,    max: 100,  name: "Novice",     emoji: "🌱" },
  { min: 100,  max: 250,  name: "Apprentice", emoji: "⚔️" },
  { min: 250,  max: 500,  name: "Warrior",    emoji: "🛡️" },
  { min: 500,  max: 900,  name: "Knight",     emoji: "🏇" },
  { min: 900,  max: 1400, name: "Champion",   emoji: "🏆" },
  { min: 1400, max: 2000, name: "Legend",     emoji: "👑" },
  { min: 2000, max: 9999, name: "Mythic",     emoji: "🌟" },
];

export const BADGES = [
  { id: "first",    icon: "⭐", label: "First Quest",   desc: "Complete your first task",   check: s => s.completedCount >= 1  },
  { id: "five",     icon: "🏅", label: "On a Roll",     desc: "Complete 5 tasks",           check: s => s.completedCount >= 5  },
  { id: "ten",      icon: "🏆", label: "Dedicated",     desc: "Complete 10 tasks",          check: s => s.completedCount >= 10 },
  { id: "streak3",  icon: "🔥", label: "On Fire",       desc: "Reach a 3-day streak",       check: s => s.streak >= 3          },
  { id: "xp100",    icon: "💎", label: "XP Collector",  desc: "Earn 100 XP",                check: s => s.totalXP >= 100       },
  { id: "xp500",    icon: "👑", label: "XP Master",     desc: "Earn 500 XP",                check: s => s.totalXP >= 500       },
];

export const MOCK_LEADERBOARD = [
  { id: "s1", name: "ShadowCraft", xp: 1820, streak: 14, color: "#7c6af7" },
  { id: "s2", name: "NovaBlade",   xp: 1340, streak: 9,  color: "#f76a6a" },
  { id: "s3", name: "ZenMaster",   xp: 980,  streak: 21, color: "#3dd68c" },
  { id: "s4", name: "IronFox",     xp: 620,  streak: 5,  color: "#f7c948" },
];

export const SAMPLE_TASKS = [
  { id: 1, text: "Complete React component library", category: "work",     priority: "high",   done: false, createdAt: Date.now() - 86400000 },
  { id: 2, text: "30 min workout session",           category: "health",   priority: "medium", done: false, createdAt: Date.now() - 72000000 },
  { id: 3, text: "Watch useReducer tutorial",        category: "learning", priority: "medium", done: false, createdAt: Date.now() - 36000000 },
  { id: 4, text: "Read for 20 minutes",              category: "personal", priority: "low",    done: false, createdAt: Date.now() },
];
