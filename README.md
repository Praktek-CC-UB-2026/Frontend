# Task Manager - Frontend

Frontend SPA untuk aplikasi Task Manager menggunakan Vue.js 3.

## Tech Stack

- **Vue.js** 3 (Options API)
- **Vue Router** 4
- **Axios** (HTTP Client)
- **Bootstrap** 5 (via CDN)
- **Vite** (Build tool)

## Fitur

- Login & Register
- Task List (CRUD)
- Status badges (pending, in_progress, done)
- Token-based authentication
- Auto-redirect saat token expired

## Setup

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
```

## Tugas: Docker

Buatkan konfigurasi Docker untuk frontend ini:

1. **Dockerfile** — Multi-stage build (Node Alpine → Nginx Alpine)
2. **nginx.conf** — SPA routing (fallback ke index.html)

> Lihat branch `complete` untuk referensi jawaban.
