<<<<<<< HEAD
# ⚡ CodeForge – Next-Generation Developer Collaboration Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-indigo.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-emerald.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38bdf8.svg)](https://tailwindcss.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ed.svg)](https://www.docker.com/)

CodeForge is an original, enterprise-grade developer collaboration platform inspired by modern Git platforms (GitHub, GitLab, Linear) with unique branding, glassmorphism UI/UX, built-in Git simulation, real-time collaboration (Socket.IO), AI-powered developer tools, team Kanban/Scrum boards, organization management, and comprehensive analytics.

---

## 📸 Platform Highlights & Architecture

```mermaid
graph TD
    User([Developer / Admin]) --> Frontend[React + Vite + Tailwind Frontend]
    Frontend --> AuthCtx[Auth & Socket Context]
    Frontend --> Redux[Redux Toolkit Store]
    Frontend --> Monaco[Monaco Editor & Git UI]
    Frontend --> Recharts[Analytics & Recharts]
    
    Frontend <-->|REST API / Axios| Backend[Node.js + Express Backend]
    Frontend <-->|WebSocket| SocketIO[Socket.IO Engine]
    
    Backend --> Controllers[API Controllers]
    Controllers --> Security[JWT / Helmet / Rate Limiter]
    Controllers --> GitEngine[Git Simulation Subsystem]
    Controllers --> AIEngine[AI Developer Tools Engine]
    Controllers --> Mongo[(MongoDB Atlas / Mongoose)]
```

---

## 🚀 Key Features

### 1. 💻 Embedded Monaco Code Studio
- **Multi-File Explorer**: Interactive sidebar with file tree navigation (`App.jsx`, `server.js`, `README.md`).
- **VS-Dark Theme & Syntax Highlighting**: Auto-detects language mode (JavaScript, TypeScript, Python, CSS, HTML, Markdown).
- **Auto-Save & File Operations**: Real-time save status indicator, file creation, rename, and deletion capabilities.
- **Live Markdown Renderer**: Integrated `react-markdown` viewer for README rendering.

### 2. 🔀 Git Simulation Engine
- **Branch Management**: Branch creation, branch switching (`main`, `feature/*`, `fix/*`).
- **Commit History**: Interactive timeline of commits with sha, author, timestamp, and additions/deletions diff summary.
- **Pull Requests & Code Reviews**: Merge PR workflow, source/target branch comparison, and line-level merge conflict detection algorithm.
- **Tag Releases**: Version tagging with automated release notes.

### 3. 🤖 AI Developer Tools Studio
- **AI README Generator**: Auto-generates structured GitHub-style READMEs based on project stack and description.
- **AI Commit Message Generator**: Converts brief feature hints into conventional commit syntax (e.g. `feat(auth): implement refresh token rotation`).
- **AI PR Description Summarizer**: Formats pull request overviews with key changes and testing checkboxes.
- **AI Code Review Bot**: Evaluates code snippets, provides a quality score (0–100), and flags potential bugs or memory leak risks.
- **AI Release Notes Generator**: Assembles release logs from merged PRs and commit tags.

### 4. ⚡ Real-Time Collaboration & Team Chat
- **Socket.IO Channels**: Low-latency WebSocket room connections for team channels (`#general`).
- **Live Notifications**: Broadcasts instant alerts when team members push code, open PRs, or post comments.
- **Online Presence**: Tracks active developers across workspace channels.

### 5. 📊 Developer Dashboard & 365-Day Contribution Heatmap
- **Contribution Heatmap**: GitHub-style 52-week activity grid displaying daily commit volume and streak counters.
- **Recharts Analytics**: Commit velocity area charts, repository growth metrics, and language distribution pie charts.
- **Gamification & Badges**: Earnable developer badges ("PR Master", "14 Day Streak", "Night Owl").

### 6. 📋 Kanban & Scrum Board
- **Agile Task Management**: Columns for `To Do`, `In Progress`, `In Review`, and `Done`.
- **Task Metadata**: Assignees with avatar tags, priority indicators (`Low`, `Medium`, `High`, `Urgent`), and milestone deadlines.

### 7. 🛡️ Enterprise Security & Governance
- **Role-Based Access Control (RBAC)**: Supports 3 distinct platform roles: `Developer`, `Organization Admin`, and `Platform Admin`.
- **Security Middleware**: `Helmet` security headers, `express-rate-limit` request throttling, `express-mongo-sanitize`, and JWT Bearer token authorization.
- **Audit Logs & Monitoring**: Security trail logging for role modifications, repository archives, and organization verifications.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | React 18, Vite, Tailwind CSS, Redux Toolkit, Monaco Editor, Recharts, Framer Motion, React Router DOM, React Markdown, Axios, Socket.IO Client, Lucide Icons |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose, JWT, Socket.IO, Multer, Nodemailer, BcryptJS, Helmet, Express Rate Limit |
| **DevOps** | Docker, Docker Compose, Nginx Reverse Proxy, GitHub Actions CI/CD |

---

## 📦 Directory Structure

```
codeforge/
├── backend/
│   ├── src/
│   │   ├── config/              # Multer, Nodemailer, Socket configurations
│   │   ├── controllers/         # API logic (Auth, Repo, Issue, PR, AI, Admin, Project)
│   │   ├── middleware/          # JWT protect, Role authorization, Security limits
│   │   ├── models/              # Mongoose schemas (User, Repo, Commit, PR, Issue, Task, etc.)
│   │   ├── routes/              # Express API endpoints
│   │   ├── services/            # Git simulation, AI engine, Socket engine
│   │   └── server.js            # Express server main entrypoint
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable UI (Navbar, Sidebar, Heatmap, Monaco Editor, AI Modal, Chat)
│   │   ├── context/             # AuthContext & SocketContext
│   │   ├── pages/               # Landing, Dashboard, Profile, RepoDetail, OrgList, Search, Leaderboard, Admin
│   │   ├── redux/               # Redux Toolkit store & slices
│   │   ├── services/            # Axios API helper
│   │   ├── App.jsx              # Main React Router setup
│   │   └── main.jsx             # React DOM root entry point
│   ├── Dockerfile
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── docker-compose.yml
├── nginx.conf
├── .github/workflows/deploy.yml
└── README.md
```

---

## 🛠️ Quick Start Guide

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Local Development Mode

#### Start Backend API Engine (Terminal 1)
```bash
cd backend
npm install
npm run dev
```
> Server listening on `http://localhost:5000` (includes zero-db demo fallback mode).

#### Start Frontend Application (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
> Application available on `http://localhost:5173`.

---

### 2. Docker Compose Production Run

Ensure Docker Desktop is running, then execute:

```bash
docker compose up --build
```

Access the unified production build via Nginx at `http://localhost`.

---

## 🔗 Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Create developer account |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token |
| `GET` | `/api/auth/me` | Fetch authenticated developer profile |
| `GET` | `/api/repos` | List public & private repositories |
| `POST` | `/api/repos` | Create new repository |
| `GET` | `/api/issues` | Fetch repository issue tracker list |
| `GET` | `/api/pull-requests` | Fetch active pull requests |
| `POST` | `/api/ai/readme` | Generate AI README markdown |
| `POST` | `/api/ai/code-review` | Execute AI code review bot on snippet |
| `GET` | `/api/admin/dashboard` | Platform Admin governance metrics |

---

## 📄 License
This project is licensed under the MIT License.
=======
# Codeforge
>>>>>>> 35c89d6603701b64a7857784b2b23c243b0b6e6d
