# Product Requirements Document (PRD)
## Delunchlanz Ent — Event Organizer & Nightlife Experience Platform

**Versi:** 3.0 (Finalisasi Alur Reservasi, Inventory Table & Dashboard)  
**Tanggal:** 31 Agustus 2026  
**Status:** Final  
**Kategori:** Website / Web Application  

---

## 1. Ringkasan Eksekutif

**Delunchlanz Ent** adalah tim *entertainment* dan *event organizer* berbasis di Jakarta yang menciptakan pengalaman kehidupan malam (*nightlife experiences*) melalui perpaduan musik, energi, dan budaya. 

Pada **Versi 3.0** ini, website bertransisi dari sekadar *digital storefront* menjadi platform operasional yang terintegrasi dengan **Supabase**. Fokus utama pengembangan ini adalah memisahkan alur transaksi pengguna menjadi tiga pilar utama: **RSVP (Tiket Masuk), Guestlist (Pendataan Tamu), dan Hosting (Booking Table dengan Sistem Kuota)**. Selain itu, sistem dilengkapi dengan **Admin Dashboard** untuk manajemen event, kuota meja per venue, dan pengelolaan basis data pelanggan.

---

## 2. Fitur Utama & Alur Pengguna (User Flows)

Sistem merespons kebutuhan operasional *nightlife* dengan membagi alur pendaftaran menjadi 3 kategori interaksi yang spesifik pada halaman Detail Event:

### A. RSVP (Pembelian Tiket Masuk)
- **Fungsi:** Untuk transaksi pembelian tiket masuk reguler.
- **Alur (Front-end):** Saat pengguna menekan tombol **"RSVP / Buy Tickets"**, tidak ada formulir yang ditampilkan di website.
- **Eksekusi:** Pengguna akan langsung di-*redirect* (Deep Link) ke WhatsApp Admin dengan pesan otomatis (contoh: *"Halo, saya ingin RSVP tiket untuk event [Nama Event]..."*). Transaksi dan konfirmasi sepenuhnya dilakukan manual via WhatsApp.

### B. Guestlist (Masuk Daftar Tamu Tanpa Meja)
- **Fungsi:** Murni untuk pendataan *guestlist* (gratis/syarat khusus) tanpa jaminan tempat duduk.
- **Alur (Front-end):** Pengguna menekan tombol **"Guestlist"** dan diarahkan mengisi form pop-up/halaman di web.
- **Field Form:** Nama Lengkap, Username Instagram, Nomor Telepon/WA.
- **Eksekusi:** Setelah di-*submit*, data masuk ke database Supabase (`guestlists`). Pengguna melihat notifikasi *"Pendaftaran Guestlist Berhasil"*. Tidak ada pengalihan ke WhatsApp.

### C. Hosting (Booking Table / Dapat Meja)
- **Fungsi:** Untuk reservasi meja dengan sistem kuota (*inventory*) yang menyesuaikan tata letak *venue*.
- **Alur (Front-end):** 
  1. Sistem mengecek ketersediaan meja di database.
  2. Pengguna klik **"Hosting / Book Table"** dan mengisi form: Nama Lengkap, Username Instagram, Nomor Telepon, dan **Dropdown Pilihan Meja** (misal: VIP Sofa, Standard Table - *opsi ini dinamis per venue*).
  3. Jika kuota jenis meja habis, opsi di dropdown bertuliskan "Sold Out" dan tidak bisa dipilih. Jika total seluruh meja habis, form otomatis tertutup / tombol utama menjadi "Fully Booked".
- **Eksekusi:** Data masuk ke Supabase, kuota meja otomatis berkurang. Setelah sukses, pengguna diarahkan ke WhatsApp Admin untuk mengurus pembayaran *Down Payment (DP)* / *Minimum Spend*.

---

## 3. Area Admin (Back-End / CMS Dashboard)

Dashboard diakses melalui rute `/admin/dashboard` dan diproteksi dengan sistem **Supabase Auth** (Email/Password), di mana registrasi publik ditutup.

### Modul 1: Manajemen Event & Venue (Inventory System)
- **Buat/Edit Event:** Admin dapat mengatur Nama Event, Tanggal, Venue, dan Upload Poster.
- **Setup Table (Hosting):** Untuk setiap event, Admin harus mendefinisikan inventaris meja.
  - *Contoh Input Admin:* Tambah Kategori "VIP Sofa" (Kuota: 3), Tambah Kategori "Standing Bar" (Kuota: 5).
  - Admin dapat memantau *real-time* sisa kuota (misal: "VIP Sofa terisi 2/3").

### Modul 2: Manajemen Data Pelanggan (CRM)
- **Tabel Guestlist & Hosting:** Admin dapat melihat daftar orang yang mengisi form. 
- **Filter & Label:** Dapat difilter berdasarkan status (Guestlist vs Hosting) dan nama event.
- **Export Data:** Fitur untuk mengunduh data ke bentuk file **CSV/Excel** untuk dicetak atau digunakan saat *door-check* di venue.

---

## 4. Skema Database (Supabase / PostgreSQL)

Sistem menggunakan 3 tabel utama yang saling berelasi:

### 1. Tabel: `events`
Menyimpan informasi utama acara.
- `id` (UUID, PK)
- `name`, `slug`, `venue`, `event_date`
- `poster_url`
- `is_active` (Boolean)

### 2. Tabel: `event_tables` (Inventory Hosting)
Menyimpan data kategori meja dan kuota untuk setiap acara.
- `id` (UUID, PK)
- `event_id` (UUID, Relasi ke `events`)
- `table_name` (String, misal: "VVIP Sofa 1", "Standing Table")
- `total_quota` (Integer, total meja tersedia)
- `available_quota` (Integer, sisa meja yang bisa dibooking)

### 3. Tabel: `registrations` (Guestlist & Hosting Data)
Menyimpan data pengunjung yang mendaftar melalui form website.
- `id` (UUID, PK)
- `event_id` (UUID, Relasi ke `events`)
- `registration_type` (Enum: `GUESTLIST`, `HOSTING`)
- `full_name`, `ig_username`, `phone_number`
- `table_id` (UUID, Relasi ke `event_tables` - *Null jika type adalah Guestlist*)
- `created_at` (Timestamp)

---

## 5. Arsitektur Informasi & Navigasi Web

```text
/ (Homepage)
├── Hero Section
├── Upcoming Events (Card UI)
│   └── Tombol: RSVP, Guestlist, Hosting
├── About, Sounds (Slider), Gallery, FAQ, Footer

/events/[slug]
├── Poster & Detail Event
├── Tombol CTA RSVP (Redirect WA)
├── Modal Form Guestlist
└── Modal Form Hosting (Cek Ketersediaan `event_tables`)

/admin
├── /login          → Supabase Auth
└── /dashboard      → CRUD Event, Setup Inventory Meja, Export CSV
```

---

## 6. Stack Teknologi
- **Front-End:** Next.js / React
- **Styling:** Tailwind CSS (Dark Theme, Urban Aesthetic)
- **Backend / Database:** Supabase (PostgreSQL)
- **Autentikasi:** Supabase Auth
- **Storage:** Supabase Storage (Untuk gambar/poster)
- **Hosting Web:** Vercel (Direkomendasikan)

---

## 7. Asumsi & Catatan Eksekusi Developer
1. **Concurrency Control:** Pada form *Hosting*, developer harus memastikan tidak ada *double-booking* jika 2 orang mensubmit form di detik yang sama untuk sisa 1 meja terakhir (gunakan *Row Level Security* atau fungsi *Atomic Update* dari PostgreSQL/Supabase).
2. Transaksi uang murni terjadi di WhatsApp. Tidak ada *payment gateway* (Midtrans/Xendit) di fase ini.
