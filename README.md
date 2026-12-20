# Webpro Full-Stack Deployment Project (NestJS + Prisma + React Vite)

Struktur monorepo ini sudah mencakup seluruh konfigurasi dari soal praktikum (CORS, `PORT`, `JWT_SECRET`, `.env.example`, `.gitignore`, `prisma/migrations/`, `VITE_API_URL`, dan `vercel.json`).

## Struktur Folder
- `backend/` — NestJS + Prisma + PostgreSQL (siap deploy ke Render & Neon)
- `frontend/` — React + Vite + TypeScript + React Router (siap deploy ke Vercel)

## Menjalankan di Lokal
### 1. Backend
```bash
cd backend
cp .env.example .env
# Isi DATABASE_URL, DIRECT_URL, dan JWT_SECRET di .env
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev
```
Backend berjalan di `http://localhost:3001`.

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`.

## Push ke GitHub (Monorepo atau 2 Repo Terpisah)
- **Satu monorepo**: jalankan `git init`, `git add .`, `git commit -m "Initial commit"`, lalu push ke repo GitHub.
- **Dua repo terpisah**: jalankan `git init` di dalam `backend/` dan `frontend/` masing-masing, lalu push ke dua repo GitHub terpisah.
- Pastikan `prisma/migrations/` ikut ter-commit dan `.env` tidak ter-commit (`git status`).
