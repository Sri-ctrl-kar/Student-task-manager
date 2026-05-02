# ⚔️ Quest Board — Gamified Task Manager
## Your Capstone Project Study Notes

---

## How to Run the Project

```bash
# Step 1: Install dependencies (only needed once)
npm install

# Step 2: Start the development server
npm start

# The app opens at http://localhost:3000
```

---

## Project Folder Structure

```
gamified-task-manager/
│
├── public/
│   └── index.html          ← The single HTML page React mounts into
│
├── src/
│   ├── index.js            ← Entry point — renders App into index.html
│   ├── index.css           ← Global CSS variables and resets
│   ├── App.jsx             ← Root component — assembles everything
│   ├── App.css
│   │
│   ├── components/         ← Reusable UI pieces
│   │   ├── Sidebar.jsx     ← Player stats, XP bar, badges
│   │   ├── AddTask.jsx     ← Controlled form to add tasks
│   │   ├── TaskList.jsx    ← Splits tasks into active/done sections
│   │   ├── TaskCard.jsx    ← Single task row with complete/delete
│   │   ├── Leaderboard.jsx ← Ranked player list
│   │   └── XPPopup.jsx     ← Animated popup on task completion
│   │
│   ├── hooks/
│   │   └── useGameState.js ← Custom hook: ALL game logic lives here
│   │
│   └── data/
│       └── gameData.js     ← Constants: XP values, levels, badges
│
└── package.json            ← Project config and dependencies
```

---

## React Concepts Used — What to Know for Your Presentation

### 1. JSX (used in every .jsx file)
JSX is the HTML-like syntax inside JavaScript. It looks like HTML but it's
actually JavaScript. React converts it to `React.createElement()` calls.

```jsx
// This JSX...
const element = <h1 className="title">Hello</h1>;

// ...is the same as:
const element = React.createElement("h1", { className: "title" }, "Hello");
```

**Where in the project:** Every component file uses JSX.

---

### 2. Components (Sidebar.jsx, TaskCard.jsx, etc.)
A component is just a JavaScript function that returns JSX. Components let
you split the UI into independent, reusable pieces.

```jsx
function TaskCard({ task }) {      // Receives props as first argument
  return <div>{task.text}</div>;   // Returns JSX
}
```

**Where in the project:** `src/components/` — every file is a component.

---

### 3. Props (short for "properties")
Props are how parent components pass data DOWN to children. They are
read-only inside the child — the child can never change its own props.

```jsx
// Parent passes props:
<TaskCard task={task} onComplete={completeTask} onDelete={deleteTask} />

// Child receives and uses them:
function TaskCard({ task, onComplete, onDelete }) { ... }
```

**Where in the project:** App.jsx passes props to Sidebar, TaskList, etc.

---

### 4. useState Hook
useState is how components remember things. Changing state triggers a
re-render (React updates the DOM automatically).

```jsx
const [count, setCount] = useState(0);  // Initial value = 0
// count  → current value
// setCount → function to update it
```

**Where in the project:**
- `App.jsx` — activeTab (which tab is showing)
- `AddTask.jsx` — inputText, category (form fields)
- `useGameState.js` — tasks, totalXP, completedCount, streak, popup

---

### 5. useEffect Hook
useEffect runs code AFTER React renders, for "side effects" like saving to
localStorage, fetching data, or setting timers.

```jsx
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]); // Re-runs only when `tasks` changes
```

**Where in the project:** `useGameState.js` — saves state to localStorage.

---

### 6. Custom Hooks (useGameState.js)
A custom hook is a function whose name starts with `use` and uses other
hooks inside. It lets you extract and reuse stateful logic.

```jsx
// Define:
export function useGameState() {
  const [tasks, setTasks] = useState([]);
  // ... more logic ...
  return { tasks, addTask, completeTask };
}

// Use in any component:
const { tasks, addTask } = useGameState();
```

**Where in the project:** `src/hooks/useGameState.js`
All game logic (XP, levels, streaks, badges) is in this one file.

---

### 7. Conditional Rendering
Show different JSX based on a condition, using ternary operators or &&.

```jsx
// Ternary — show one thing OR another
{isLoggedIn ? <Dashboard /> : <LoginPage />}

// && — show something OR nothing
{tasks.length > 0 && <TaskList tasks={tasks} />}
```

**Where in the project:**
- `TaskList.jsx` — shows empty state OR task cards
- `XPPopup.jsx` — returns null if not visible
- `App.jsx` — switches between TaskList and Leaderboard tabs

---

### 8. List Rendering with .map()
To render a list of components, use JavaScript's `.map()` which transforms
an array of data into an array of JSX elements.

```jsx
{tasks.map((task) => (
  <TaskCard key={task.id} task={task} />
))}
```

The `key` prop is required — React uses it to track which items changed.

**Where in the project:** `TaskList.jsx`, `Leaderboard.jsx`, `Sidebar.jsx`

---

### 9. Controlled Inputs
A controlled input is one whose value is managed by React state (not the
DOM). Every keystroke updates state; state determines what the input shows.

```jsx
const [text, setText] = useState("");

<input
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
```

**Where in the project:** `AddTask.jsx` — the task text input and dropdown.

---

### 10. localStorage
The browser's localStorage lets you store data that survives page refreshes.
It works like a key-value dictionary and stores strings only.

```js
localStorage.setItem("key", JSON.stringify(data)); // Save
const data = JSON.parse(localStorage.getItem("key")); // Load
```

**Where in the project:** `useGameState.js` — all game state is saved here.

---

### 11. CSS Variables (Custom Properties)
Defined in `:root` in `index.css`, CSS variables let you change one value
and have it update everywhere in the app.

```css
:root {
  --accent: #7c6af7;    /* Define */
}

.button {
  background: var(--accent);   /* Use */
}
```

**Where in the project:** `index.css` defines all colours; every CSS file
uses `var(--...)` — so you can change the whole colour scheme in one place.

---

### 12. Array Methods Used
- `.filter()` — returns a new array with only matching items
- `.map()` — transforms each item, returns a new array
- `.find()` — returns the first item matching a condition
- `.sort()` — sorts an array (modifies in place; we spread first to be safe)
- `.includes()` — checks if a value is in an array

**Where in the project:** `useGameState.js`, `TaskList.jsx`, `Leaderboard.jsx`

---

## Things You Can Customise

| What to change | File to edit |
|---|---|
| XP values per category | `src/data/gameData.js` |
| Level names and thresholds | `src/data/gameData.js` |
| Badge unlock conditions | `src/data/gameData.js` |
| Colour scheme | `src/index.css` (change CSS variables) |
| Mock leaderboard players | `src/data/gameData.js` |
| Player name | `src/components/Sidebar.jsx` |
| App title | `public/index.html` and `src/App.jsx` |

---

## Ideas for Improvements (to show your own initiative)

1. **User login screen** — let the player set their own name/avatar
2. **Due dates** — add a date picker and sort by urgency
3. **Sound effects** — Web Audio API chime on task complete
4. **Dark/light toggle** — swap CSS variable values with a button
5. **Confetti animation** — use the `canvas-confetti` npm package on level-up
6. **Backend** — connect to Firebase so data is real and leaderboard is live

---

*Built with React 18 · Create React App · localStorage*
