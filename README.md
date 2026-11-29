# 🌐 Personal Portfolio Website — Bima Sakti

Website portofolio pribadi yang menampilkan profil profesional, riwayat pengalaman magang, proyek unggulan (Data Analytics, Otomasi Bot, & Pengembangan Web), sertifikasi, serta informasi kontak[cite: 6]. Dibangun dengan desain modern, responsif, dan mendukung fitur multi-bahasa (*ID/EN*)[cite: 6].

🔗 **Live Demo:** [portofolio-bimasakti-eta.vercel.app](https://portofolio-bimasakti-eta.vercel.app)

---

## ✨ Fitur Utama

- **Desain Responsif & Minimalis:** Tampilan bersih menggunakan HTML5, CSS kustom, dan Tailwind CSS agar optimal di perangkat desktop maupun mobile[cite: 6].
- **Dukungan Multi-Bahasa (`translations.js`):** Pergantian bahasa antarmuka secara dinamis[cite: 6].
- **Navigasi & Komponen Modular:** Pemisahan bagian halaman (*Header*, *Experience*, *Project*, *Contact*, *Footer*) untuk kemudahan pemeliharaan kode[cite: 6].
- **Pratinjau CV & Sertifikat Langsung:** Akses langsung dokumen CV (`BimaCV.pdf`) serta sertifikat pengalaman industri (`BimaTelkom.pdf` dan `BimaVinix.pdf`)[cite: 6].

---

## 📂 Proyek yang Ditampilkan

1. **Dashboard Visualisasi Data Karhutla** (`visualisasikarhutlah.png`)  
   Analisis dan visualisasi interaktif sebaran titik panas serta dampak kebakaran hutan dan lahan untuk mendukung pengambilan keputusan berbasis data[cite: 6].
2. **Telegram Bot Otomasi Laporan Harian** (`bottelegram.png`)  
   Bot Telegram untuk mengotomatisasi alur pelaporan operasional dan pemantauan data secara *real-time*[cite: 6].
3. **Sistem Website Sewa Apartemen (`sarp.png`)**  
   Aplikasi web manajemen penyewaan unit apartemen berbasis **Laravel & MySQL** dengan fitur pengelolaan unit, pemesanan, dan laporan admin[cite: 6].
4. **Sistem Pengarsipan Dokumen Dinas (`Pengarsipan.jpg`)**  
   Aplikasi web pengarsipan surat masuk dan pengelolaan dokumen instansi berbasis **PHP Native & MySQL**[cite: 6].

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3 (`base.css`, `background.css`), Tailwind CSS, JavaScript (`main.js`, `templates.js`, `tools.js`, `translations.js`)[cite: 6]
- **Icons & Styling:** Font Awesome
- **Deployment & Hosting:** GitHub & Vercel

---

## 📁 Struktur Direktori

```text
Portofolio/
└── HTML/
    ├── index.html                  # Halaman utama portofolio
    ├── css/
    │   ├── background.css          # Styling latar belakang & efek visual
    │   └── base.css                # Styling dasar & tipografi
    ├── cv/
    │   └── BimaCV.pdf              # Dokumen Curriculum Vitae
    ├── img/
    │   ├── fotobebas1.jpeg         # Foto profil utama
    │   ├── fotobebas2.jpeg         # Foto profil pendukung
    │   ├── project/                # Tangkapan layar proyek unggulan
    │   └── Sertifikat/             # Dokumen PDF sertifikat magang & pelatihan
    ├── js/
    │   ├── main.js                 # Logika interaksi utama halaman
    │   ├── templates.js            # Pemuatan komponen template HTML
    │   ├── tools.js                # Fungsi utilitas pendukung
    │   └── translations.js         # Kamus terjemahan multi-bahasa
    └── template/
        ├── header.html             # Bagian navigasi & hero
        ├── experience.html         # Bagian riwayat pengalaman
        ├── project.html            # Bagian daftar proyek
        ├── contact.html            # Bagian formulir & informasi kontak
        └── footer.html             # Bagian footer halaman
```[cite: 6]

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/ItsMeBIIMS/nama-repo-portofolio.git](https://github.com/ItsMeBIIMS/nama-repo-portofolio.git)
