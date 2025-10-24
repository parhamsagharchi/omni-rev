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
ppnpm install
```

---

## 🧩 Local Development

```bash
ppnpm run dev
```

App runs at [http://localhost:3000](http://localhost:3000)

---

## 🧱 Build for Production

```bash
ppnpm run build
ppnpm run preview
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
| `pnpm run dev` | Start dev server |
| `pnpm run build` | Build for production |
| `pnpm run preview` | Preview production build |
| `pnpm run lint` | Lint code with ESLint |
| `pnpm run format` | Format code with Prettier |

---

## 🧾 License

MIT © 2025 — Omnirev
