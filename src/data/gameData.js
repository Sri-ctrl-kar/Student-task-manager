// src/data/gameData.js
// ---------------------------------------------------------------------------
// All the "game rules" live here. If you want to tweak XP values, level
// names, or badge conditions — this is the only file you need to change.
// ---------------------------------------------------------------------------

// How much XP each task category is worth
// Work tasks are hardest → most XP, Personal are easier → less XP
export const XP_PER_CATEGORY = {
  work:     30,
  health:   25,
  learning: 20,
  personal: 15,
};

// Level thresholds and display names
// Each entry: { min XP needed, max XP to reach next level, level name }
export const LEVELS = [
  { min: 0,    max: 100,  name: "Novice",      emoji: "🌱" },
  { min: 100,  max: 250,  name: "Apprentice",  emoji: "⚔️" },
  { min: 250,  max: 500,  name: "Warrior",     emoji: "🛡️" },
  { min: 500,  max: 900,  name: "Knight",      emoji: "🏇" },
  { min: 900,  max: 1400, name: "Champion",    emoji: "🏆" },
  { min: 1400, max: 2000, name: "Legend",      emoji: "👑" },
  { min: 2000, max: 9999, name: "Mythic",      emoji: "🌟" },
];

// Badge definitions
// Each badge has an id, display icon, a label, and a "check" function.
// The check function receives the current game state and returns true/false.
export const BADGES = [
  {
    id: "first_quest",
    icon: "⭐",
    label: "First Quest",
    description: "Complete your very first task",
    check: (state) => state.completedCount >= 1,
  },
  {
    id: "five_done",
    icon: "🏅",
    label: "On a Roll",
    description: "Complete 5 tasks",
    check: (state) => state.completedCount >= 5,
  },
  {
    id: "ten_done",
    icon: "🏆",
    label: "Dedicated",
    description: "Complete 10 tasks",
    check: (state) => state.completedCount >= 10,
  },
  {
    id: "streak_3",
    icon: "🔥",
    label: "On Fire",
    description: "Reach a 3-day streak",
    check: (state) => state.streak >= 3,
  },
  {
    id: "xp_100",
    icon: "💎",
    label: "XP Collector",
    description: "Earn 100 total XP",
    check: (state) => state.totalXP >= 100,
  },
  {
    id: "xp_500",
    icon: "👑",
    label: "XP Master",
    description: "Earn 500 total XP",
    check: (state) => state.totalXP >= 500,
  },
];

// Mock leaderboard data — fake other "players" for the leaderboard tab
// In a real app this would come from a backend/database
export const MOCK_LEADERBOARD = [
  { id: "shadow",  name: "ShadowCraft", xp: 1820, streak: 14, color: "#7c6af7" },
  { id: "nova",    name: "NovaBlade",   xp: 1340, streak: 9,  color: "#f76a6a" },
  { id: "zen",     name: "ZenMaster",   xp: 980,  streak: 21, color: "#3dd68c" },
  { id: "iron",    name: "IronFox",     xp: 620,  streak: 5,  color: "#f7c948" },
];
