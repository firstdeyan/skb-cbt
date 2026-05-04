# Project Requirements Document (PRD): Premium SKB Simulator (HR & Academic)

## 1. Project Overview

Project ini bertujuan untuk membangun Web App interaktif premium sebagai platform simulasi Tes Kompetensi Bidang (TKB/SKB) posisi Administrasi Sumber Daya Manusia dan Administrasi Akademik.

Fokus utama adalah menciptakan _learning experience_ yang **Modern, Minimalist, Elegant Premium, dan Relaxing**. Web ini harus menghilangkan kesan "tegang" dari sebuah ujian, mengubahnya menjadi sesi latihan yang nyaman, estetik, dan _user-friendly_ dengan fitur interaktif kelas dunia.

## 2. Tech Stack & Architecture

- **Frontend:** HTML5, CSS3 (menggunakan Custom Properties/Variables), Vanilla JavaScript (ES6+).
- **Architecture:** Bangun struktur kode Vanilla JS yang modular dan rapi (pisahkan logika _state_, _rendering_ UI, dan _data fetching_). Pastikan performa cepat dan bersih.
- **Deployment:** Dirancang untuk siap di-_deploy_ sebagai Static Site di GitHub Pages.
- **Data Source:** Aplikasi mengambil data dari _file_ lokal `soal.json` (Sumber soal merupakan _generate_ AI yang dirancang setara dengan studi kasus TKB CPNS/PTN-BH dari internet).

## 3. UI/UX & Theming Guidelines

- **Color Palette (Aesthetic, Soft & Relaxing - No White):**
  - **Primary Background:** Warm Beige/Pastel (contoh: `#E8E0D5`) untuk memberikan kesan sejuk dan rileks. Sama sekali tidak menggunakan warna putih murni.
  - **Primary Accent:** Pastel Pink yang lembut (contoh: `#E5A9A9`) untuk tombol aktif, _progress bar_, dan efek _hover_.
  - **Text Color:** Coklat Tua / Dark Espresso (contoh: `#4A362B`) untuk visibilitas yang nyaman di mata.
  - **Feedback Colors:** Warm Mint (Benar - `#A3C9A8`) & Warm Coral (Salah - `#E08A8A`).
- **Typography:** Gunakan font _sans-serif_ yang bulat, ramah, dan modern seperti **Quicksand** atau **Plus Jakarta Sans**.
- **Visual Style (Neumorphism Core):** Konsep utama desain adalah **Neumorphism** (elemen UI menyatu dengan _background_ melalui _highlight_ dan _shadow_ yang sangat _soft_). _Glassmorphism_ hanya digunakan sesekali sebagai aksen (misal pada modal/overlay). Sudut membulat (_rounded corners_) dan transisi animasi yang sangat _smooth_ wajib diaplikasikan. Tampilan wajib 100% responsif (_mobile-first_).

## 4. Tone of Voice & Copywriting (Sangat Penting!)

- _Wording_ di seluruh aplikasi (tombol, _pop-up_, hasil, _feedback_) harus **sangat user-friendly, hangat, empatik, dan suportif**.
- Hindari kata-kata kaku bergaya mesin.
  - _Daripada:_ "Jawaban Salah. Klik Lanjut."
  - _Gunakan:_ "Ups, kurang tepat! Nggak apa-apa, yuk pelajari pembahasannya di bawah."
  - _Daripada:_ "Skor: 40/100. Gagal."
  - _Gunakan:_ "Kerja bagus sudah menyelesaikan simulasi! Masih ada ruang untuk berkembang, yuk coba lagi biar makin mantap!"

## 5. Core Features & User Flow

### A. Landing Page yang Menyambut Hangat

- Tampilan selamat datang yang estetik dan memotivasi.
- Pilihan mode ujian (Administrasi SDM, Akademik, atau Campuran).
- Tombol aksi (CTA) utama: "Mulai Latihan Sekarang" dengan interaksi sentuhan yang elegan.

### B. Exam Interface & Question Navigation

- **Header:** Menampilkan kategori soal saat ini dengan rapi.
- **Question Navigation Grid (Fitur Utama):** Sediakan panel berisi deretan kotak nomor soal (misal 1-20).
  - _Fungsi:_ Pengguna bisa klik nomor berapa saja untuk loncat ke soal tersebut (fleksibel, tidak terkunci linear).
  - _Indikator Visual:_ Beri warna berbeda pada nomor soal yang "Belum Dijawab", "Sudah Dijawab", dan "Sedang Aktif".
- **Timer & Progress:** Indikator progres yang cantik dan _timer_ mundur (dengan opsi sembunyikan _timer_ jika membuat panik).
- **Question Card:** Area pertanyaan dengan _line-height_ lega.
- **Options:** 4 pilihan ganda dalam bentuk _card_ atau tombol lebar yang mudah di-klik (_touch-friendly_).

### C. Feedback Mechanism (Review Mode)

- **Interaktif & Edukatif:** Saat opsi dipilih dan disubmit, sistem tidak langsung pindah ke soal berikutnya.
- **Color Feedback:** Jawaban terpilih di- _highlight_ hijau jika benar, atau merah lembut jika salah (sambil menunjukkan jawaban yang benar).
- **Explanation Box:** Kotak pembahasan muncul di bawah soal dengan transisi halus. Desain kotaknya estetik dan teksnya sangat jelas.
- Jika JSON memiliki atribut khusus (misal tipe jebakan/SOP), tampilkan _badge_ atau _icon_ menarik di kotak penjelasan (Contoh: "💡 Tips SOP Birokrasi!").

### D. Result / Score Dashboard

- Halaman selebrasi setelah _submit_ seluruh ujian.
- Menampilkan skor akhir dalam bentuk visualisasi yang indah (misal _donut chart_ warna pastel).
- Tampilkan ringkasan statistik (Jumlah Benar, Jumlah Salah, Belum Dijawab).
- Sediakan tombol "Review Jawaban" (melihat kembali detail kesalahan) dan "Ulangi Latihan" untuk memancing semangat belajar berkelanjutan.
