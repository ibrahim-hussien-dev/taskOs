# 👾 TASKOS — SPACE MISSION MANAGER

```
████████╗ █████╗ ███████╗██╗  ██╗ ██████╗ ███████╗
╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝██╔═══██╗██╔════╝
   ██║   ███████║███████╗█████╔╝ ██║   ██║███████╗
   ██║   ██╔══██║╚════██║██╔═██╗ ██║   ██║╚════██║
   ██║   ██║  ██║███████║██║  ██╗╚██████╔╝███████║
   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝
```

> ★ INSERT COIN TO CONTINUE ★

---

## 🚀 MISSION BRIEFING

**TASKOS** is a retro space-themed task management app built with React.
Manage your missions, track your crew, and customize your pilot profile —
all from the comfort of deep space.

---

## 🛸 TECH STACK

| MODULE | TECHNOLOGY |
|---|---|
| 🖥️ UI Framework | React 18 |
| 🎨 Styling | Tailwind CSS |
| ⚡ Icons | Font Awesome |
| 🔤 Fonts | Press Start 2P + Orbitron |
| 🧭 Routing | React Router DOM v6 |
| 💾 Storage | localStorage |
| ⚙️ Build Tool | Vite |

---

## 🌌 FEATURES

- ✅ **MISSIONS** — Add, complete, delete and filter your tasks
- 🔍 **MISSION DETAIL** — Click any task to view and add detailed notes
- 👥 **CREW** — Browse GitHub users and view their full profiles
- 🧑‍🚀 **PILOT PROFILE** — Upload avatar, set your name, email, age and bio
- 💾 **AUTO-SAVE** — All data persists in localStorage across sessions
- 🌠 **SPACE UI** — Animated starfield, CRT scanlines, neon glow effects

---

## 📁 PROJECT STRUCTURE

```
src/
├── App.jsx                   # Root component — state & routes
├── App.css                   # Global styles — stars, scanlines, animations
├── tasks.js                  # Initial seed tasks
│
└── components/
    ├── utils/
    │   └── Navbar.jsx        # Navigation bar with active route highlight
    │
    └── pages/
        ├── Home.jsx          # Landing page with mission select cards
        ├── Todo.jsx          # Task list with filter & toggle
        ├── TaskDetail.jsx    # Single task view with detail input
        ├── Profile.jsx       # Pilot profile with avatar upload
        ├── Friends.jsx       # GitHub users grid
        └── FriendDetail.jsx  # Single GitHub user profile
```

---

## ⚙️ INSTALLATION

```bash
# 1. Clone the repo
git clone https://github.com/yourname/taskos.git

# 2. Enter the directory
cd taskos

# 3. Install dependencies
npm install

# 4. Install Font Awesome
npm install @fortawesome/react-fontawesome @fortawesome/free-solid-svg-icons @fortawesome/fontawesome-svg-core

# 5. Launch mission
npm run dev
```

---

## 🎮 HOW TO PLAY

```
[ HOME ]      → Select your destination from the mission cards
[ TODO ]      → Add a new mission and track its status
[ TASK ]      → Click a mission title to open its detail page
[ FRIENDS ]   → View GitHub crew members and their profiles
[ PROFILE ]   → Set your pilot info and upload your avatar
```

---

## 🧠 CONCEPTS USED

This project was built as a **first React project** and covers:

- `useState` — storing and updating component data
- `useEffect` — fetching data and syncing with localStorage
- `useParams` — reading dynamic route parameters (`:id`)
- `useNavigate` — programmatic navigation between pages
- `useRef` — accessing DOM elements directly (file input)
- **Props** — passing data between parent and child components
- **Lifting State Up** — sharing state across multiple components
- **Dynamic Routing** — `/todo/:id` and `/friends/:id`
- **localStorage** — persisting data between browser sessions
- **FileReader API** — converting image uploads to base64 strings

---

## 🌠 SCREENSHOTS

> _Coming soon — launch the app and witness the galaxy yourself_

---

## 📡 API

This app uses the public **GitHub Users API** — no authentication required:

```
GET https://api.github.com/users         → List of users
GET https://api.github.com/users/:login  → Single user profile
```

> ⚠️ Rate limit: 60 requests/hour for unauthenticated requests

---

## 🕹️ MADE WITH

```
♥  React   ♥  Vite   ♥  Tailwind   ♥  Font Awesome
♥  Press Start 2P   ♥  GitHub API   ♥  localStorage
```

---

```
█▀▀ █▀█ █▀▄ █▀▀   █░░ █░█ █▀▀ █▄▀
█▄█ █▄█ █▄▀ ██▄   █▄▄ █▄█ █▄▄ █░█
```

> _"In space, no one can hear your console.log"_
