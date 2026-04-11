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

Built as a **first React project** — from zero to full authentication,
dynamic routing, form validation, and persistent storage.

---

## 🛸 TECH STACK

| MODULE | TECHNOLOGY |
|---|---|
| 🖥️ UI Framework | React 18 |
| 🎨 Styling | Tailwind CSS |
| ⚡ Icons | Font Awesome |
| 🔤 Fonts | Press Start 2P + Orbitron |
| 🧭 Routing | React Router DOM v6 |
| 📋 Forms | Formik |
| ✅ Validation | Yup |
| 💾 Storage | localStorage |
| ⚙️ Build Tool | Vite |

---

## 🌌 FEATURES

### 🔐 Authentication
- Signup with name, email and password
- Login checks against saved accounts in localStorage
- Can't login without signing up first
- Session persists across page refreshes
- Protected routes — redirect to login if not authenticated
- Logout clears session

### ✅ Missions (Todo)
- Add, complete, and delete tasks
- Filter by All / Active / Completed
- Click any task to open its detail page
- Add detailed notes to each task
- All data auto-saves to localStorage

### 👥 Crew (Friends)
- Browse real GitHub users via the GitHub API
- Click any crew member to view their full profile
- Shows repos, followers, following, bio, location

### 🧑‍🚀 Pilot Profile
- Displays name and email from signup automatically
- Upload a custom avatar image
- Avatar shows in navbar across the whole app

### 🌠 Space UI
- Animated starfield with twinkling stars
- CRT scanline overlay effect
- Neon glow on text and borders
- Retro pixel font (Press Start 2P)
- Nebula glow blobs in background
- Mobile-first responsive design
- Hamburger menu on mobile

---

## 📁 PROJECT STRUCTURE

```
src/
├── App.jsx                     # Root — state, auth, routes
├── App.css                     # Global styles — stars, scanlines, animations
│
└── components/
    ├── utils/
    │   └── Navbar.jsx          # Responsive navbar with auth state
    │
    └── pages/
        ├── Home.jsx            # Landing page with mission select cards
        ├── Login.jsx           # Login form with Formik + Yup
        ├── Signup.jsx          # Signup form with Formik + Yup
        ├── Todo.jsx            # Task list with filter & toggle
        ├── TaskDetail.jsx      # Single task view with detail input
        ├── Profile.jsx         # Pilot profile with avatar upload
        ├── Friends.jsx         # GitHub users grid
        └── FriendDetail.jsx    # Single GitHub user full profile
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

# 5. Install Formik and Yup
npm install formik yup

# 6. Launch mission
npm run dev
```

---

## 🎮 HOW TO PLAY

```
[ SIGNUP ]    → Create your pilot account first
[ LOGIN ]     → Enter email + password to access the app
[ HOME ]      → Select your destination from the mission cards
[ TODO ]      → Add a new mission and track its status
[ TASK ]      → Click a mission title to open its detail page
[ FRIENDS ]   → View GitHub crew members and their profiles
[ PROFILE ]   → Your pilot info from signup + upload avatar
[ LOGOUT ]    → End your session from the navbar
```

---

## 🔐 AUTH FLOW

```
localStorage structure:
├── "accounts"      → [{ name, email, password }, ...]  all registered users
├── "loggedInUser"  → { name, email, password, avatar } current session
└── "tasks"         → [{ id, title, completed, details }, ...]

SIGNUP:
  fill form → Yup validates → check email not taken
  → save to accounts[] → auto login → navigate to home

LOGIN:
  fill form → Yup validates → find matching email + password in accounts[]
  → not found: show error  → found: save to loggedInUser → navigate to home

PROTECTED ROUTE:
  <Protected isLoggedIn={isLoggedIn}>
    <Page />            ← shows if logged in
  </Protected>          ← redirects to /login if not
```

---

## 🧠 CONCEPTS LEARNED

| Concept | Where Used |
|---|---|
| `useState` | Every component — storing data |
| `useEffect` | Fetching API, loading localStorage |
| `useParams` | `/todo/:id` and `/friends/:id` |
| `useNavigate` | Redirecting after login/logout |
| `useRef` | Avatar file input |
| `useLocation` | Active link highlight in Navbar |
| Props | Passing state between components |
| Lifting State Up | `userInfo`, `todoTasks`, `isLoggedIn` in App |
| Dynamic Routing | `/todo/:id`, `/friends/:id` |
| Protected Routes | `<Protected>` wrapper component |
| localStorage | Tasks, auth session, user accounts |
| FileReader API | Image upload → base64 string |
| Formik | Form state management |
| Yup | Schema validation + error messages |
| Mobile-first RWD | `px-4 md:px-6`, `hidden md:flex` |

---

## 📡 EXTERNAL API

```
GitHub Users API — no auth required

GET https://api.github.com/users          → list of users
GET https://api.github.com/users/:login   → full user profile
```

> ⚠️ Rate limit: 60 requests/hour unauthenticated

---

## 🕹️ MADE WITH

```
♥  React       ♥  Vite        ♥  Tailwind
♥  Formik      ♥  Yup         ♥  React Router
♥  Font Awesome             ♥  Press Start 2P
♥  GitHub API               ♥  localStorage
```

---

```
█▀▀ █▀█ █▀▄ █▀▀   █░░ █░█ █▀▀ █▄▀
█▄█ █▄█ █▄▀ ██▄   █▄▄ █▄█ █▄▄ █░█
```

> _"In space, no one can hear your console.log"_