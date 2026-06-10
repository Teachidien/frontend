# 🌐 Daftar Rute Aplikasi & File Kode Rental Mantap

Dokumen ini memuat seluruh rute lokal aplikasi Rental Mantap (diakses pada `http://localhost:3000`) beserta pintasan file implementasinya dalam IDE untuk memudahkan penjelajahan dan pengujian Anda.

---

## 1. Halaman Publik (Frontend Pelanggan)

| Nama Halaman | Tautan Browser Lokal | File Halaman (Klik untuk Buka) | File CSS Module (Klik untuk Buka) |
| :--- | :--- | :--- | :--- |
| 🏠 **Landing Page (Beranda)** | [http://localhost:3000/](http://localhost:3000/) | [src/app/page.tsx](file:///f:/rental/frontend/src/app/page.tsx) | [src/app/page.module.css](file:///f:/rental/frontend/src/app/page.module.css) |
| 🚗 **Katalog Mobil** | [http://localhost:3000/katalog-mobil](http://localhost:3000/katalog-mobil) | [src/app/katalog-mobil/page.tsx](file:///f:/rental/frontend/src/app/katalog-mobil/page.tsx) | [src/app/katalog-mobil/page.module.css](file:///f:/rental/frontend/src/app/katalog-mobil/page.module.css) |
| 🏍️ **Katalog Motor** | [http://localhost:3000/katalog-motor](http://localhost:3000/katalog-motor) | [src/app/katalog-motor/page.tsx](file:///f:/rental/frontend/src/app/katalog-motor/page.tsx) | [src/app/katalog-motor/page.module.css](file:///f:/rental/frontend/src/app/katalog-motor/page.module.css) |
| ✨ **Layanan Lain** | [http://localhost:3000/layanan-lain](http://localhost:3000/layanan-lain) | [src/app/layanan-lain/page.tsx](file:///f:/rental/frontend/src/app/layanan-lain/page.tsx) | [src/app/layanan-lain/page.module.css](file:///f:/rental/frontend/src/app/layanan-lain/page.module.css) |
| 📞 **Hubungi Kami (Kontak)** | [http://localhost:3000/kontak](http://localhost:3000/kontak) | [src/app/kontak/page.tsx](file:///f:/rental/frontend/src/app/kontak/page.tsx) | [src/app/kontak/page.module.css](file:///f:/rental/frontend/src/app/kontak/page.module.css) |
| 🔑 **Halaman Masuk (Login)** | [http://localhost:3000/login](http://localhost:3000/login) | [src/app/login/page.tsx](file:///f:/rental/frontend/src/app/login/page.tsx) | [src/app/login/page.module.css](file:///f:/rental/frontend/src/app/login/page.module.css) |
| 📝 **Halaman Daftar (Register)** | [http://localhost:3000/register](http://localhost:3000/register) | [src/app/register/page.tsx](file:///f:/rental/frontend/src/app/register/page.tsx) | [src/app/register/page.module.css](file:///f:/rental/frontend/src/app/register/page.module.css) |

---

## 2. Halaman Dasbor Admin (`/admin`)

Seluruh halaman admin di bawah ini otomatis menggunakan komponen navigasi sidebar **[layout.tsx](file:///f:/rental/frontend/src/app/admin/layout.tsx)** dan stylesheet **[admin.module.css](file:///f:/rental/frontend/src/app/admin/admin.module.css)**.

| Nama Halaman Admin | Tautan Browser Lokal | File Halaman (Klik untuk Buka) | File CSS Module (Klik untuk Buka) |
| :--- | :--- | :--- | :--- |
| 📊 **Dashboard Utama** | [http://localhost:3000/admin](http://localhost:3000/admin) | [src/app/admin/page.tsx](file:///f:/rental/frontend/src/app/admin/page.tsx) | [src/app/admin/page.module.css](file:///f:/rental/frontend/src/app/admin/page.module.css) |
| 📋 **Daftar Booking** | [http://localhost:3000/admin/booking](http://localhost:3000/admin/booking) | [src/app/admin/booking/page.tsx](file:///f:/rental/frontend/src/app/admin/booking/page.tsx) | [src/app/admin/booking/page.module.css](file:///f:/rental/frontend/src/app/admin/booking/page.module.css) |
| 🚗 **Manajemen Armada** | [http://localhost:3000/admin/armada](http://localhost:3000/admin/armada) | [src/app/admin/armada/page.tsx](file:///f:/rental/frontend/src/app/admin/armada/page.tsx) | [src/app/admin/armada/page.module.css](file:///f:/rental/frontend/src/app/admin/armada/page.module.css) |
| ➕ **Input Booking Baru** | [http://localhost:3000/admin/input-booking](http://localhost:3000/admin/input-booking) | [src/app/admin/input-booking/page.tsx](file:///f:/rental/frontend/src/app/admin/input-booking/page.tsx) | [src/app/admin/input-booking/page.module.css](file:///f:/rental/frontend/src/app/admin/input-booking/page.module.css) |
| 📍 **Pelacakan Armada** | [http://localhost:3000/admin/pelacakan](http://localhost:3000/admin/pelacakan) | [src/app/admin/pelacakan/page.tsx](file:///f:/rental/frontend/src/app/admin/pelacakan/page.tsx) | [src/app/admin/pelacakan/page.module.css](file:///f:/rental/frontend/src/app/admin/pelacakan/page.module.css) |
| 💰 **Pembukuan Keuangan** | [http://localhost:3000/admin/pembukuan](http://localhost:3000/admin/pembukuan) | [src/app/admin/pembukuan/page.tsx](file:///f:/rental/frontend/src/app/admin/pembukuan/page.tsx) | [src/app/admin/pembukuan/page.module.css](file:///f:/rental/frontend/src/app/admin/pembukuan/page.module.css) |

---

## 3. Cara Mengakses dengan Mudah
1. Buka file **`DOMAINS.md`** ini langsung di IDE Anda.
2. **Menjalankan Server**: Pastikan server pengembangan berjalan (biasanya otomatis berjalan dengan `npm run dev`).
3. **Membuka di Browser**: Cukup arahkan kursor dan klik tautan pada kolom **"Tautan Browser Lokal"** (misal: [http://localhost:3000/admin](http://localhost:3000/admin)) untuk membuka halaman terkait di peramban Anda.
4. **Membuka Kode**: Klik pada tautan file di kolom **"File Halaman"** atau **"CSS Module"** untuk langsung membuka dan menyunting kodenya di editor.
