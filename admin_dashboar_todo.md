Frontend Tasks (Next.js 16 - Admin Module)
Fokus FE Admin adalah Data Table yang powerful (bisa sort, filter, pagination) dan eksekusi cepat.

1. Structure & Layout
[x] Route Group: Bikin folder app/(admin)/admin.

[x] Admin Layout (layout.tsx):

Sidebar beda dari user biasa (Menu: Dashboard, Verifikasi Glamping, Keuangan, Users).

[ ] Proteksi Route: Cek user role, kalau bukan admin -> Redirect to Home.

2. Dashboard Page (/admin/dashboard)
[x] Stats Cards: Komponen kotak info (Total Omset, Active Users, Pending Approval).

[x] Recent Activity Table: Tabel 5 booking terakhir.

3. Approval Page (/admin/glampings/approval)
[x] Data Table: Fetch data dari /api/admin/glampings?status=pending.

[x] Preview Modal: Pas klik baris, muncul detail glamping + foto buat dicek admin.

[x] Action Buttons: Tombol "Approve" (Hijau) dan "Reject" (Merah) yang nembak API.

4. Financial Page (/admin/payouts)
[x] Payout Table: List request pencairan dana partner.

[x] Action: Tombol "Mark as Transferred" (buat admin konfirmasi kalo udah transfer uang ke partner).

Frontend Tasks (Next.js 16 - Auth Module)
[x] Login Page: Design dark forest, API integration, Role redirection.
[x] Register Page: Role selection (Guest/Partner), API integration.

Frontend Tasks (Next.js 16 - Partner Module)
Fokus di UX yang gampang, karena partner belum tentu jago teknologi.

1. My Glampings Page (/partner/glampings)
[ ] Data Table: List glamping milik partner. Kolom: Foto, Nama, Status (Active/Pending), Harga Mulai.

[ ] Actions: Tombol Edit, View, Delete.

2. Create/Edit Wizard (The Complex Part)
Jangan bikin satu form panjang ke bawah. Pecah jadi Steps/Wizard:

[ ] Step 1: Info Dasar: Nama, Deskripsi, Kategori Vibe.

[ ] Step 2: Lokasi: Alamat teks + Interactive Map Picker (User geser pin di peta, kita ambil Lat/Long-nya).

[ ] Step 3: Fasilitas: Checkbox list (WiFi, BBQ, AC, dll).

[ ] Step 4: Foto: Upload multiple image (Drag & drop zone).

[ ] Step 5: Units (Kamar): Table dynamic input (bisa tambah baris) buat input tipe tenda & harga.

# Escape Plan Backend API Documentation

## Base URL
All API requests should be prefixed with `/api`.
Example: `http://localhost:8000/api`

## Authentication

### Register
- **URL:** `/register`
- **Method:** `POST`
- **Body:** `{ "name", "email", "password", "password_confirmation", "role" }`

### Login
- **URL:** `/login`
- **Method:** `POST`

---

## Media (Utility)

### Upload Image
- **URL:** `/media/upload`
- **Method:** `POST`
- **Body (Multipart):** `file` (image), `folder` (string)
- **Success:** `{ "url": "...", "path": "..." }`

---

## Glampings (Public)

### List Glampings
- **URL:** `/glampings`
- **Method:** `GET`

### Show Glamping
- **URL:** `/glampings/{slug}`
- **Method:** `GET`

---

## Partner Management (Protected)
Base URL: `/api/partner`

### List Own Glampings
- **URL:** `/glampings`
- **Method:** `GET`

### Create Glamping
- **URL:** `/glampings`
- **Method:** `POST`
- **Body:** `{ "name", "description", "address", "latitude", "longitude", "access_type", "facilities"[] }`

### Manage Units
- **URL:** `/glampings/{glamping_id}/units`
- **Method:** `POST`
- **Body:** `{ "title", "capacity", "total_stock", "price_weekday", "price_weekend" }`

---

## Admin Management (Protected)
Base URL: `/api/admin`

### Stats
- **URL:** `/stats`
- **Method:** `GET`

### Approval
- **URL:** `/glampings/{id}/status`
- **Method:** `PATCH`
- **Body:** `{ "status": "active" | "rejected", "rejection_reason": "..." }`

### Payouts
- **URL:** `/withdrawals`
- **Method:** `GET`
- **Approve Payout:** `POST /withdrawals/{id}/approve`
