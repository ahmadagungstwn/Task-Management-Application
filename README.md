# Task Flow — Task Management Application

**Task Flow** is a modern, high-performance web application designed for software development teams, project managers, and startups to manage projects, track Kanban tasks, and balance team capacity in one clear control center.

---

## ✨ Features

- **Control Room Dashboard**: Live overview of total projects, completed sprint targets, recent task movements, and team workload.
- **Projects Portfolio**: Interactive project directory with real-time search, status filter tabs, completion progress bars, and milestone tracking.
- **Kanban Tasks Board**: Drag/click interactive Kanban board divided into `Todo`, `In Progress`, `Review`, and `Done` swimlanes. Includes card detail dialogs.
- **People Operations & Team Directory**: Monitor team role coverage, capacity percentage, and current workload limits.
- **Interactive Form Modals**: Create new tasks, projects, or invite team members via clean dialog overlays.
- **Clean Minimal Design System**: Professional light theme using standardized CSS variables, clear typographic hierarchy, and responsive mobile navigation drawer.

---

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM v7
- **Styling**: Modern CSS Design Tokens & Reset (`Manrope` & `Sora` Typography)
- **Linting**: ESLint v9

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. Clone or open the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the development server locally:
```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

### Production Build

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Code Linting

Run ESLint checks:
```bash
npm run lint
```

---

## 📁 Folder Structure

```text
Task Management Application/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI (AppShell, Modal)
│   ├── pages/           # Application views (Dashboard, Projects, Tasks, Users, Login)
│   ├── App.jsx          # Primary application routes & shell layout
│   ├── data.js          # Project & Task data sources
│   ├── index.css        # Unified Design System tokens & layout rules
│   └── main.jsx         # React application entrypoint
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML template
├── package.json         # Project dependencies & scripts
├── prd.md               # Product Requirements Document
├── README.md            # Documentation
└── vite.config.js       # Vite configuration
```
