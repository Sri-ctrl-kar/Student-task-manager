# ⚔️ QuestBoard — Gamified Task Manager
**Capstone Project | Web Development | Education Domain**

---

## 🚀 How to Run

```bash
npm install
npm run dev
# Opens at http://localhost:5173
```

## 📦 Tech Stack (Per SOP)

| Requirement         | Used                          |
|---------------------|-------------------------------|
| Frontend Framework  | React 18 + Vite               |
| State Management    | Redux Toolkit (2 slices)      |
| Routing             | React Router v6               |
| Styling             | Tailwind CSS v3               |
| API / Data          | localStorage (persistent)     |
| Charts              | Recharts                      |

## ✅ Advanced Features Implemented

1. **Search + Filter + Sort** — QuestBoard page has live search, category filter, status filter, and 4 sort options
2. **Debounced Search** — `useDebounce` custom hook delays search by 300ms to avoid re-renders on every keystroke
3. **Dashboard with Charts** — Bar chart, Pie chart, Area chart using Recharts; Leaderboard
4. **Multi-step Form** — AddTaskModal has Step 1 (details) and Step 2 (priority + preview) with validation
5. **Dark Mode Toggle** — Controlled via Redux `uiSlice` + Tailwind `darkMode: "class"`

## 📁 Project Structure

```
src/
├── main.jsx              ← Entry point (Redux Provider)
├── App.jsx               ← Router + layout
├── index.css             ← Tailwind directives + globals
│
├── store/
│   ├── index.js          ← configureStore
│   ├── tasksSlice.js     ← Tasks state + game logic (Redux Toolkit)
│   └── uiSlice.js        ← Dark mode + popup state
│
├── hooks/
│   ├── useGameSelectors.js ← Derived values (level, XP%, badges)
│   └── useDebounce.js      ← Debounce hook (300ms delay)
│
├── data/
│   └── gameData.js       ← XP values, levels, badges, leaderboard
│
├── components/ui/
│   ├── Sidebar.jsx       ← Nav + player stats
│   ├── TaskCard.jsx      ← Single task row
│   ├── AddTaskModal.jsx  ← Multi-step form modal
│   └── XPPopup.jsx       ← Completion animation popup
│
└── pages/
    ├── QuestBoard.jsx    ← Main task page (search/filter/sort)
    ├── Dashboard.jsx     ← Charts + leaderboard
    └── Badges.jsx        ← Badge collection
```

---

## 🧠 React Concepts to Know for Viva

### Redux Toolkit (tasksSlice.js, uiSlice.js)
- `createSlice` — bundles `state + reducers + actions` in one file
- `configureStore` — creates the store, includes DevTools automatically
- `useSelector(state => state.tasks.tasks)` — read state in components
- `useDispatch()` → `dispatch(addTask({...}))` — trigger state updates
- Reducers **must not mutate state** — Redux Toolkit uses Immer under the hood so you can write `state.tasks.push(...)` and it handles immutability

### React Router v6 (App.jsx)
- `<BrowserRouter>` wraps the whole app
- `<Routes> + <Route path="/" element={<Page />}>` — declares URL routes
- `<NavLink>` — like `<Link>` but adds `isActive` class automatically
- `useNavigate()` — programmatic navigation (redirect after form submit)

### Custom Hooks (useDebounce, useGameSelectors)
- Any function starting with `use` that uses React hooks inside
- `useDebounce` — returns a delayed version of a value using `useEffect + setTimeout`
- `useGameSelectors` — reads from Redux and computes derived values

### useMemo (QuestBoard.jsx)
- Caches expensive computations between renders
- Only recalculates when its dependency array changes
- Used for: filtering + sorting the task list

### Recharts (Dashboard.jsx)
- `<ResponsiveContainer>` — makes charts fill their parent div
- `<BarChart data={array}>` + `<Bar dataKey="fieldName">`
- `<PieChart>` + `<Pie>` + `<Cell fill={color}>` for coloured slices
- `<AreaChart>` + `<Area>` for trend lines with gradient fill
- Custom `<Tooltip>` component for styled tooltips

### Tailwind CSS
- Utility-first: style by adding class names directly in JSX
- `@layer components { .card {...} }` — create reusable custom classes
- `darkMode: "class"` in config — add `class="dark"` to `<html>` to enable

---

## 🎮 Game Mechanics

| Category  | Base XP | × Low | × Medium | × High |
|-----------|---------|-------|----------|--------|
| Work      | 30      | 30    | 45       | 60     |
| Health    | 25      | 25    | 37       | 50     |
| Learning  | 20      | 20    | 30       | 40     |
| Personal  | 15      | 15    | 22       | 30     |

**Levels:** Novice (0) → Apprentice (100) → Warrior (250) → Knight (500) → Champion (900) → Legend (1400) → Mythic (2000)
