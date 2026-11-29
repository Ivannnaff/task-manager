# StudyDesk

StudyDesk adalah ruang kerja untuk mahasiswa: menyusun tugas kuliah, memahami materi dengan AI, dan mendapat pengingat deadline lewat WhatsApp.

Demo: https://bot-taskmanager.vercel.app

Akun demo:
- Email: `tylenol@gmail.com`
- Password: `tylenol123`

## Fitur

- Dashboard dengan statistik tugas, daftar tugas terdekat, dan pencarian
- Kanban tiga kolom: Belum, Dikerjakan, Selesai. Status bisa diubah lewat dropdown atau drag & drop
- Upload materi PDF, Word, PowerPoint, Excel, dan gambar. Teks diekstrak lalu disimpan
- Asisten belajar dari materi: penjelasan, kunci jawaban, dan post-test interaktif
- Catatan dengan warna dan pin
- Notifikasi deadline mendesak di header
- Login per user dengan Supabase Auth, reset password, dan konfirmasi logout
- Data terpisah per user menggunakan Row Level Security di Supabase
- Nomor WhatsApp tujuan diatur tiap user lewat pengaturan notifikasi
- Pengingat deadline otomatis pukul 07.00 dan 20.00 WIB melalui GitHub Actions
- Anti-spam pengiriman, satu pesan per tugas per slot per hari
- Validasi ukuran dan tipe file di backend, serta rate limiting pada endpoint API

## Teknologi

- Frontend: Vite, React, TypeScript, Tailwind CSS, dnd-kit
- Backend: Next.js Route Handlers
- Database dan storage: Supabase PostgreSQL, Supabase Storage
- Auth: Supabase Auth dengan JWT
- AI: Google Gemini
- Bot WhatsApp: Baileys, dijalankan lewat GitHub Actions
- Deploy: Vercel untuk frontend dan backend

## Alur singkat

```
Browser
  ↓
Frontend Vercel
  ↓ JWT
Backend Vercel
  ↓
Supabase (data per user)
  ↑ service key
GitHub Actions → Bot WhatsApp → nomor tiap user
```

## Menjalankan secara lokal

```bash
npm --prefix backend install
npm --prefix frontend install

npm --prefix backend run dev     # http://localhost:3000
npm --prefix frontend run dev    # http://127.0.0.1:5173
```

Untuk bot WhatsApp:

```bash
cd whatsapp-bot
npm install
npm start
```

## Konfigurasi

Backend, `backend/.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
SUPABASE_STORAGE_BUCKET
GEMINI_API_KEY
BACKEND_API_KEY
```

Frontend, `frontend/.env.local`:

```
VITE_API_URL=http://localhost:3000/api
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

Bot, `whatsapp-bot/.env`:

```
API_URL
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
BACKEND_API_KEY
```

Tabel Supabase yang dipakai: `tasks`, `notes`, `ai_responses`, `profiles`, `wa_sessions`, dan `wa_logs`.

## Perintah verifikasi

```bash
npm --prefix frontend run lint
npm --prefix frontend run build
npm --prefix backend run build
```
