# Task Manager - Frontend (Complete)

Frontend SPA untuk aplikasi Task Manager menggunakan Vue.js 3, lengkap dengan konfigurasi Docker.

## Tech Stack

- **Vue.js** 3 (Options API)
- **Vue Router** 4
- **Axios** (HTTP Client)
- **Bootstrap** 5 (via CDN)
- **Vite** (Build tool)
- **Docker** (Multi-stage build: Node Alpine → Nginx Alpine)

## Fitur

- Login & Register
- Task List (CRUD)
- Status badges (pending, in_progress, done)
- Token-based authentication
- Auto-redirect saat token expired

## Quick Start (Docker)

```bash
# Build dan jalankan
docker build -t task-frontend .
docker run -p 8080:80 task-frontend

# Akses di http://localhost:8080
```

Atau gunakan `docker-compose.yml` dari Backend repo untuk menjalankan semua service sekaligus.

## Development Mode

```bash
# Install dependencies
npm install

# Jalankan dev server
npm run dev

# Build untuk production
npm run build
```

Dev server berjalan di http://localhost:5173

## Konfigurasi API

API base URL dikonfigurasi di `src/services/api.js`:
```javascript
baseURL: 'http://localhost:8000/api'
```

Pastikan backend sudah berjalan di port 8000 sebelum menggunakan frontend.

## Test Account

```
Email: test@test.com
Password: password
```

## Docker Files

| File | Keterangan |
|------|-----------|
| `Dockerfile` | Multi-stage: Node 20 Alpine (build) → Nginx Alpine (serve) |
| `.dockerignore` | Exclude node_modules, dist |
| `nginx.conf` | SPA routing (fallback ke index.html) + static asset caching |

## Struktur

```
src/
├── views/
│   ├── Login.vue        # Halaman login
│   ├── Register.vue     # Halaman register
│   └── TaskList.vue     # Halaman CRUD tasks
├── services/
│   ├── api.js           # Axios instance + interceptors
│   ├── auth.js          # Auth service (login, register, logout)
│   └── task.js          # Task service (CRUD)
├── router/
│   └── index.js         # Routes + navigation guards
├── App.vue              # Root component + navbar
├── main.js              # Entry point
└── style.css            # Custom styles
Dockerfile               # Multi-stage Docker build
nginx.conf               # Nginx SPA config
.dockerignore             # Docker build exclusions
```
