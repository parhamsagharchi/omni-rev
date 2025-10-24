# 🧭 Omnirev Dashboard

A modern, high-performance analytics dashboard built with **React + TypeScript + Vite**, styled with **Ant Design** and **TailwindCSS**, and powered by **Redux Toolkit Query** for efficient API management.

---

## 🚀 Features

- ⚡️ **Vite + React + TypeScript** — lightning-fast builds and DX
- 🎨 **Ant Design + TailwindCSS** — elegant, scalable UI system
- 🔁 **RTK Query** — declarative API fetching and caching
- 🔐 **AuthGuard provider** — secure routing
- 📊 **Dashboard views** — charts, tables, and KPIs
- 📱 **Responsive design** — adaptive layout for all screens
- 🧱 **Modular architecture** — hooks, services, and providers separation

---

## 🧑‍💻 Development Setup

### 1. Clone the repository
```bash
git clone https://gitlab.com/parhamsagharchi/omni-rev.git
cd omni-rev
```

### 2. Use the correct Node version
```bash
nvm use v22.13.1
```

### 3. Install dependencies
```bash
pnpm install
```

---

## 🧩 Local Development

Start the development server:

```bash
pnpm run dev
```

> The app runs at [http://localhost:3000](http://localhost:3000)

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_API_URL=https://api.example.com
```

> 🧠 Note: Only variables prefixed with **`VITE_`** are available in the frontend.

---

## 🧱 Build for Production

```bash
pnpm run build
pnpm run preview
```

- The production build will be available in `/dist`
- Preview locally at [http://localhost:4173](http://localhost:4173)

---

## 🐳 Docker Deployment

### 🧰 Build the Docker Image
```bash
docker build -t omnirev-dashboard   --build-arg VITE_API_URL=https://api.example.com   .
```

### ▶️ Run the Container
```bash
docker run -p 8080:80 --name omnirev-dashboard omnirev-dashboard
```

> The app will be live at [http://localhost:8080](http://localhost:8080)

---

## 🧾 Dockerfile Overview

- **Node 22 Alpine** for build and dependency installation  
- **pnpm** managed via `corepack`  
- **nginx** for production serving with SPA fallback  
- Cached dependencies for faster rebuilds  

---

## 🧠 Project Structure

```
src/
 ├─ assets/          # images, icons
 ├─ components/      # shared UI components
 ├─ pages/           # page-level routes (dashboard, contacts, etc.)
 ├─ stores/          # Redux Toolkit slices + RTK Query APIs
 │   └─ services/    # API service definitions
 ├─ providers/       # context providers (AuthGuard, etc.)
 ├─ hooks/           # custom reusable hooks
 ├─ router/          # route configuration
 └─ main.tsx         # entry point
```

---

## 🧪 Common Scripts

| Command | Description |
|----------|-------------|
| `pnpm run dev` | Start dev server |
| `pnpm run build` | Build production bundle |
| `pnpm run preview` | Preview production build |
| `pnpm run lint` | Run ESLint |
| `pnpm run format` | Format code with Prettier |

---

## 📦 Docker Compose (Optional)

If you prefer using Docker Compose, create a `docker-compose.yml`:

```yaml
version: "3.9"
services:
  omnirev-dashboard:
    build:
      context: .
      dockerfile: Dockerfile
      args:
        VITE_API_URL: "https://api.example.com"
    ports:
      - "8080:80"
    restart: unless-stopped
```

Then run:
```bash
docker compose up --build -d
```

---

## 🧾 License

**MIT License** © 2025 — Omnirev Team

---

### 💡 Notes

- Uses **Node 22** for all environments  
- Supports **pnpm**, **Tailwind**, **Ant Design**, and **Redux Toolkit Query** out of the box  
- Ready for deployment on **Vercel**, **Docker**, or any static hosting platform  

---

### 🧰 Maintainers

**Omnirev Frontend Team**  
For issues or feature requests, please open a ticket on GitLab.
