# 🧭 Omnirev Dashboard

A modern dashboard built with **React + TypeScript + Vite**, powered by **Ant Design**, **TailwindCSS**, and **Redux Toolkit Query** for data fetching.

---

## 🚀 Features

- ⚡️ Vite + React + TypeScript
- 🧩 Ant Design UI + TailwindCSS utilities
- 🔁 RTK Query for API communication
- 🌗 Fully responsive layout
- 🔐 AuthGuard provider structure
- 📊 Dashboard with charts and tables
- 🧱 Clean architecture with hooks and services

---

## 🧑‍💻 Development Setup

### 1. Clone the repo
```bash
git clone https://gitlab.com/parhamsagharchi/omni-rev.git
cd omnirev-dashboard
```

### 2. Install dependencies
```bash
nvm use v22.13.1
pnpm install
```

---

## 🧩 Local Development

```bash
pnpm run dev
```

App runs at [http://localhost:3000](http://localhost:3000)

---

## 🧱 Build for Production

```bash
pnpm run build
pnpm run preview
```

---

## 🧠 Project Structure

```
src/
 ├─ assets/          # images, icons
 ├─ components/      # shared UI components
 ├─ pages/           # page-level routes (dashboard, contacts, etc.)
 ├─ stores/          # Redux Toolkit slices + RTK Query APIs
 │   └─ services/    # service APIs (contacts, markets, etc.)
 ├─ providers/       # context providers (AuthGuard, etc.)
 ├─ hooks/           # custom hooks
 ├─ router/          # react-router routes
 └─ main.tsx         # entry point
```

---

## 🧪 Common Scripts

| Command | Description |
|----------|--------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint code with ESLint |
| `npm run format` | Format code with Prettier |

---

## 🧾 License

MIT © 2025 — Omnirev
