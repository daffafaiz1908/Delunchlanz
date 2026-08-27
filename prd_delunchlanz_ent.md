# Product Requirements Document (PRD)
## Delunchlanz Ent — Event Organizer & Nightlife Experience Platform

**Versi:** 1.0  
**Tanggal:** 26 Agustus 2026  
**Status:** Final  
**Kategori:** Website / Landing Page  

---

## 1. Ringkasan Eksekutif

**Delunchlanz Ent** adalah tim *entertainment* dan *event organizer* berbasis di Jakarta, Indonesia, yang didirikan pada tahun 2025. Kami berdedikasi untuk menciptakan pengalaman kehidupan malam (*nightlife experiences*) yang tak terlupakan melalui perpaduan musik, energi, dan budaya. Berawal dari Jakarta, kami memiliki visi untuk memperluas jangkauan ke berbagai wilayah lain di seluruh Indonesia. Website ini berfungsi sebagai **digital storefront** utama untuk memperkenalkan brand, mengkomunikasikan *passion* kami terhadap genre musik spesifik, menampilkan acara mendatang, dan memfasilitasi konversi audiens.

### Tagline
> *"as long as the speakers survive jd Create an unforgettable event with delunchlanz.ent."*

### Target Audiens
| Segmen | Deskripsi |
|---|---|
| **Primary** | Penikmat kehidupan malam dan skena musik urban (18–35 tahun) di Jakarta dan kota besar lainnya |
| **Secondary** | Komunitas pecinta genre R&B, Hip-Hop, Afro, Amapiano, Baile, dan Breakbeat |
| **Tertiary** | Venue, artis, DJ lokal/internasional, dan mitra kolaborasi event |

---

## 2. Tujuan Produk

| # | Tujuan | Metrik Keberhasilan |
|---|---|---|
| 1 | Membangun identitas Delunchlanz Ent sebagai pelopor kultur musik urban | Peningkatan followers Instagram/TikTok |
| 2 | Memfasilitasi penjualan tiket event | Jumlah pesan WhatsApp masuk untuk pembelian tiket |
| 3 | Mendorong RSVP table & reservasi | Jumlah kontak WhatsApp masuk dari website |
| 4 | Mendukung ekspansi dari Jakarta ke kota lain | Persentase *traffic* website dari luar Jakarta |
| 5 | Menarik mitra kolaborasi (brand/venue) | Jumlah inquiry collaboration per bulan |

---

## 3. Fitur & Fungsionalitas yang Ada

### 3.1 Navigasi & Header

| Elemen | Deskripsi | Status |
|---|---|---|
| Logo (Delunchlanz Ent) | Link ke `#home` | ✅ Ada |
| Menu: Home | Anchor link ke section hero | ✅ Ada |
| Menu: About | Anchor link ke section about | ✅ Ada |
| Dropdown: Social Media | Menampilkan link Instagram & TikTok | ✅ Ada |
| Tombol: Contact Us | Link WhatsApp langsung | ✅ Ada |
| Sticky Header | Header mengikuti scroll pengguna | ✅ Ada |

**Gap / Peluang Peningkatan:**
- ❌ Tidak ada menu "Events" di navbar (hanya diakses lewat hero)
- ❌ Tidak ada menu "Gallery" di navbar
- ❌ Tidak ada fitur login / area member

---

### 3.2 Hero Section

| Elemen | Deskripsi |
|---|---|
| Headline utama | "Music, Energy, and Culture" |
| Subheadline | "as long as the speakers survive jd Create an unforgettable event with delunchlanz.ent." |
| CTA Primer | **"Explore Events"** — scroll ke section events |
| CTA Sekunder | **"Book Table"** — buka WhatsApp dengan pesan pre-filled |
| Background | Desain visual nightlife / dark aesthetic yang energik |

---

### 3.3 Upcoming Events

Menampilkan event mendatang dalam format **card event**.

**Data yang Ditampilkan per Event:**
- Nama Event (contoh: *Afro-Baile Nights*)
- Deskripsi singkat event & highlight genre
- Tanggal & waktu (contoh: Friday, Sept 5, 2026 | 9 PM - Late)
- Lokasi venue & Kota (Mendukung ekspansi luar Jakarta)

**Action per Event:**
| Tombol | Aksi |
|---|---|
| **Tickets** | Membuka modal dengan opsi tiket (Pre-Register / Buy Tickets) |
| **RSVP Table** | Membuka WhatsApp dengan pesan pre-filled untuk reservasi meja |
| **Get Tickets** | Link langsung ke WhatsApp untuk pembelian tiket |

**Fitur Modal Tiket:**
- Menampilkan event detail (nama, tanggal, venue, deskripsi)
- Link ke Pre-Register (halaman detail event internal)
- Tombol Buy Tickets (link diarahkan ke WhatsApp)

**Gap:**
- ❌ Hanya menampilkan 1 event sekaligus (tidak ada carousel/list multi-event)
- ❌ Tidak ada filter berdasarkan genre/tanggal/kota
- ❌ Tidak ada notifikasi atau reminder untuk event mendatang

---

### 3.4 Halaman Event Detail (Pre-Register)

Halaman internal `/events/[event-slug]` yang menampilkan:
- Poster event
- Nama & deskripsi lengkap event
- Informasi venue & tanggal
- Lineup DJ/Artist (Fokus pada spesialisasi genre)
- Tombol Pre-Register / Get Tickets (Diarahkan ke WhatsApp)

**Gap:**
- ❌ Tidak ada form registrasi internal (masih redirect ke WhatsApp)
- ❌ Tidak ada countdown timer ke hari H
- ❌ Tidak ada sharing button (share to social media)

---

### 3.5 About Section

Menampilkan cerita brand Delunchlanz Ent:
- **Sejarah & Misi:** Didirikan tahun 2025 di Jakarta, dengan visi ekspansi nasional.
- **Signature Event IPs** — koleksi event seri yang menjadi "brand IP" Delunchlanz
  - Setiap IP ditampilkan dalam bentuk **poster yang dapat diklik**
  - Klik poster membuka **modal lightbox** untuk melihat poster ukuran penuh

**Gap:**
- ❌ Tidak ada halaman dedicated "About" yang lebih detail
- ❌ Tidak ada informasi tentang tim atau founders
- ❌ Tidak ada press / media coverage section

---

### 3.6 Delunchlanz's Sound (Value Proposition Slider)

Slider interaktif yang menampilkan spesialisasi kurasi musik dan nilai utama kami:

| Slide | Judul | Konten |
|---|---|---|
| 1 | **Urban Grooves** | Passion kami pada R&B / Hip-Hop & Top 40 |
| 2 | **Global Rhythms** | Membawa gelombang Afro & Amapiano ke lantai dansa |
| 3 | **High Energy** | Intensitas maksimal dengan Miami Bass, Baile, & Breakbeat |
| 4 | **Unforgettable Experience** | Crowd energy tinggi, koneksi antar manusia, & budaya nightlife yang aman |

**Fitur Slider:** Navigasi dengan indikator progress (dots/bars).

---

### 3.7 Event Gallery

Menampilkan koleksi foto dari event-event yang sudah berlangsung.

**Format:** Grid foto / masonry layout  
**Konten:** Real event photos dari nightlife events (fokus pada crowd, DJ, dan energi)

**Gap:**
- ❌ Tidak ada filter berdasarkan event, genre, atau kota
- ❌ Tidak ada lightbox/fullscreen viewer untuk foto
- ❌ Tidak ada link ke Instagram untuk more photos

---

### 3.8 Panduan Beli Tiket (How to Buy Tickets)

Section edukatif dengan 4 langkah visual:

| Step | Label | Deskripsi |
|---|---|---|
| 01 | Choose Event | Browse dan pilih event yang diinginkan |
| 02 | Click Tickets | Klik tombol tickets pada event card |
| 03 | Chat via WhatsApp | Hubungi admin melalui WhatsApp untuk konfirmasi tiket & pembayaran |
| 04 | Show Your Ticket | Tunjukkan bukti tiket di pintu masuk |

---

### 3.9 FAQ (Frequently Asked Questions)

Komponen accordion interaktif dengan topik:
- Lokasi event (Jakarta & Kota lainnya)
- Prosedur RSVP & tiket via WhatsApp
- Dress code & protokol keamanan
- Peluang partnership / kolaborasi (Artist/Venue)

**Gap:**
- ❌ Jumlah FAQ masih terbatas
- ❌ Tidak ada search/filter dalam FAQ
- ❌ Tidak ada halaman FAQ dedicated

---

### 3.10 Footer

**Informasi yang tersedia:**
- Quick Links: Home, Events, About, Contact
- Email: `delunchlanzent@gmail.com`
- WhatsApp: `0858 8714 7063`
- Social media: 
  - Instagram: [delunchlanz.ent](https://www.instagram.com/delunchlanz.ent?igsi=cmt6cXUxMjM5MG51)
  - TikTok: [@delunchlanzz](https://www.tiktok.com/@delunchlanzz?_r=1&_t=ZS-99BeQYorGo1)

**Quick Message Links (Pre-filled WhatsApp):**
| Tipe Pesan | Template Pesan |
|---|---|
| Event Collaboration | "Hi Delunchlanz Ent, I'm interested in Event Collaboration" |
| Private / Brand Event | "Hi Delunchlanz Ent, I'm interested in a Private / Brand Event" |
| General Inquiry | "Hi Delunchlanz Ent, I have a question" |

---

### 3.11 Floating Chat Widget

Widget tombol mengambang di pojok kanan bawah yang menampilkan popover dengan 3 opsi:
1. **RSVP Table** → WhatsApp (`0858 8714 7063` dengan pesan pre-filled untuk RSVP)
2. **Buy Tickets** → WhatsApp (tanya & beli tiket)
3. **General Inquiry** → WhatsApp (pertanyaan umum)

---

## 4. Arsitektur Informasi

```
/ (Homepage — Single Page Application)
├── #home         → Hero Section
├── #events       → Upcoming Events
├── #about        → Brand Story & Expansion Vision
│   └── [Lightbox] → Poster viewer modal
├── #sounds       → Value Proposition Slider (Genres)
├── #gallery      → Event Gallery
├── #guide        → How to Buy Tickets
├── #faq          → FAQ Accordion
└── #contact      → Footer / Contact

/events/[slug]    → Halaman Detail Event (Pre-Register Page)
```

---

## 5. Integrasi & Kanal Komunikasi

| Platform | Fungsi | Integrasi |
|---|---|---|
| **WhatsApp** | RSVP Table, Beli Tiket, Inquiry | Deep link `wa.me/6285887147063` dengan pesan pre-filled |
| **Instagram** | Brand awareness, portfolio visual | Tautan langsung ke [Profil Instagram](https://www.instagram.com/delunchlanz.ent?igsi=cmt6cXUxMjM5MG51) |
| **TikTok** | Konten viral, promosi event | Tautan langsung ke [Profil TikTok](https://www.tiktok.com/@delunchlanzz?_r=1&_t=ZS-99BeQYorGo1) |
| **Ticketing / Penjualan Tiket Resmi** | Penjualan tiket & Reservasi | Diarahkan langsung ke WhatsApp |
| **Email** | Komunikasi formal | `delunchlanzent@gmail.com` |

---

## 6. Desain & Estetika

### Palet Warna
| Elemen | Warna |
|---|---|
| Background utama | Hitam pekat (`#000000` / deep dark) |
| Aksen utama | Tergantung branding |
| Teks | Putih (`#ffffff`) & abu-abu muda |
| CTA Primer | Warna solid aksen |
| CTA Sekunder | Outlined / ghost button |

### Tipografi
- Modern, bold sans-serif (mencerminkan kultur Hip-Hop/Urban)
- Hierarki heading yang tegas dan berani

### Visual Style
- **Dark mode** sebagai default
- Nuansa underground / premium nightlife
- Gambar event real yang berfokus pada dinamika crowd dan DJ
- Micro-animations pada slider & accordion

---

## 7. Gap & Rekomendasi Fitur (Roadmap)

### 🔴 Prioritas Tinggi (Quick Wins)

| # | Fitur | Alasan |
|---|---|---|
| 1 | **Multi-event & City listing** | Harus bisa menampilkan event di berbagai kota (Jakarta & ekspansi) |
| 2 | **Dedicated Events Page** | Halaman tersendiri `/events` dengan list semua event + filter genre/kota |
| 3 | **Event Countdown Timer** | Timer di halaman detail event untuk meningkatkan urgensi pembelian tiket |
| 4 | **Gallery Lightbox** | Viewer fullscreen untuk foto galeri |
| 5 | **Tombol "Events" di Navbar** | Aksesibilitas navigasi ke events lebih mudah |

### 🟡 Prioritas Menengah

| # | Fitur | Alasan |
|---|---|---|
| 6 | **Social Share Buttons** | Share event ke IG Story, WhatsApp, Twitter |
| 7 | **Waitlist / Reminder** | Notifikasi email/WA jika event hampir sold out |
| 8 | **Past Events Archive** | Halaman arsip event lama untuk membangun kredibilitas nasional |
| 9 | **Testimonials / Reviews** | Social proof dari event-goers sebelumnya |
| 10 | **Artist / DJ Roster Page** | Halaman khusus menampilkan talent & resident DJ Delunchlanz |

### 🟢 Prioritas Rendah (Future Enhancement)

| # | Fitur | Alasan |
|---|---|---|
| 11 | **User Account / Login** | Simpan history tiket & RSVP |
| 12 | **Direct Ticket Sales Integration** | Integrasikan ticketing in-app (tanpa redirect manual ke WA) |
| 13 | **Newsletter Signup** | Database email untuk blast promosi event |
| 14 | **Event Notification Push** | Pemberitahuan push untuk event baru di kota pengguna |
| 15 | **Spotify/Apple Music Integration** | Embedded playlist untuk R&B, Afro, Amapiano, dll |

---

## 8. Analisis Kompetitif (Potensi)

| Aspek | Delunchlanz Ent (Saat Ini) | Best Practice Industri |
|---|---|---|
| Event Discovery | Satu event di homepage | List dinamis + filter (Kota & Genre) |
| Ticketing | Redirect ke WhatsApp | In-app checkout |
| RSVP | WhatsApp manual | Form digital + konfirmasi otomatis |
| Gallery | Grid statis | Integrasi Instagram feed |
| CRM | 0 (tidak ada) | Email capture + CRM |
| Analytics | Tidak terlihat | GA4 / Pixel integration |

---

## 9. Asumsi & Batasan

> [!NOTE]
> **Asumsi Teknis**
> - Website dibangun menggunakan framework JavaScript modern (kemungkinan Next.js atau React)
> - Hosting pada domain custom
> - Tidak ada backend/database internal di fase awal; semua interaksi menggunakan WhatsApp

> [!WARNING]
> **Batasan Saat Ini**
> - Tidak ada sistem ticketing internal — semua redirect langsung ke admin WhatsApp
> - Tidak ada CRM atau database pengguna
> - Konten event bersifat statis (hardcoded), bukan CMS-driven
> - Komunikasi B2C sepenuhnya bergantung pada WhatsApp personal

---

## 10. Kriteria Sukses

| KPI | Target (3 bulan ke depan) |
|---|---|
| Unique Visitors / bulan | > 5.000 |
| Klik WhatsApp dari website | > 200 per event |
| Konversi RSVP dari website | > 50 table per event |
| Bounce Rate | < 60% |
| Average Session Duration | > 2 menit |
| Social Media Follower Growth | +1.000/bulan (IG + TikTok) |

---

## Lampiran: Screenshot Website

> *(Placeholder untuk screenshot desain / website Delunchlanz Ent yang akan datang)*

````carousel
![Homepage — Hero Section](placeholder-delunchlanz-hero.png)
<!-- slide -->
![Upcoming Events Section](placeholder-delunchlanz-events.png)
<!-- slide -->
![About & Vision](placeholder-delunchlanz-about.png)
<!-- slide -->
![Delunchlanz Sound Slider](placeholder-delunchlanz-sounds.png)
<!-- slide -->
![Event Gallery](placeholder-delunchlanz-gallery.png)
<!-- slide -->
![How to Buy Tickets Guide](placeholder-delunchlanz-guide.png)
<!-- slide -->
![FAQ Section](placeholder-delunchlanz-faq.png)
<!-- slide -->
![Footer & Contact Section](placeholder-delunchlanz-footer.png)
<!-- slide -->
![Floating Chat Widget](placeholder-delunchlanz-chat.png)
<!-- slide -->
![Pre-Register Event Page](placeholder-delunchlanz-preregister.png)
````
