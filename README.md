# Christmas Fun Games – SD Dian Harapan Daan Mogot

Website resmi informasi acara **Christmas Celebration 2026 – SD Dian Harapan Daan Mogot** dengan tema **Christmas Wonderland 3D**. Website ini menyajikan informasi lengkap mengenai lima permainan, PIC guru, peraturan, lokasi, jadwal, dan hitung mundur acara.

## Teknologi yang Digunakan

- **React.js + Vite** (JavaScript)
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **Custom CSS** (efek salju, lampu Natal berkedip, bintang berkilau, dan glassmorphism)

## Struktur Folder

```
christmas-fun-games/
├── public/
│   ├── images/              # Ilustrasi 3D Christmas Wonderland & crest logo
│   └── music/               # Musik latar lokal bebas hak cipta (dapat diganti sendiri)
├── src/
│   ├── components/
│   │   ├── Atmosphere.jsx       # Salju turun, lampu Natal, loading screen, back-to-top
│   │   ├── Navbar.jsx           # Navigasi responsif + Music toggle (default OFF)
│   │   ├── Hero.jsx             # Halaman pembuka Christmas Wonderland
│   │   ├── GameCard.jsx         # Kartu permainan glassmorphism dengan efek 3D tilt
│   │   ├── GameDetails.jsx      # Modal popup detail permainan dengan Framer Motion
│   │   ├── GameVisuals.jsx      # Simulasi visual khusus untuk 5 permainan
│   │   ├── RulesAndSchedule.jsx # Ringkasan peraturan, scoreboard & jadwal Coming Soon
│   │   ├── Locations.jsx        # Informasi lokasi & mini map interaktif
│   │   ├── Countdown.jsx        # Hitung mundur real-time menuju Rabu, 16 Desember 2026
│   │   └── Footer.jsx           # Penutup acara dengan animasi bintang & salju
│   ├── data/
│   │   └── games.js             # Seluruh data game, PIC, lokasi, & konfigurasi jadwal
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## Cara Menjalankan Website di Visual Studio Code

1. Buka folder project `christmas-fun-games` di **Visual Studio Code** (`File` -> `Open Folder...`).
2. Buka terminal terintegrasi di VS Code (`Ctrl + \`` atau `Terminal` -> `New Terminal`).
3. Install seluruh dependency (jika belum dilakukan):
   ```bash
   npm install
   ```
   *(Catatan untuk pengguna Windows PowerShell jika muncul error ExecutionPolicy pada `npm`, jalankan `npm.cmd install` atau gunakan Command Prompt terminal di VS Code).*
4. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
   *(Atau `npm.cmd run dev` di Windows PowerShell).*
5. Tekan `Ctrl + Klik` pada alamat URL yang muncul di terminal (biasanya `http://localhost:5173/`) untuk membuka website di browser.
6. Untuk membuat build produksi sebelum upload ke hosting sekolah:
   ```bash
   npm run build
   ```

## Cara Memperbarui Data Acara, Jadwal, atau Musik

- **Memperbarui PIC, Lokasi, atau Peraturan:** Edit file `src/data/games.js`.
- **Memperbarui Jadwal Resmi:** Buka `SCHEDULE_CONFIG` di `src/data/games.js`, ganti teks `"Menunggu Pengumuman"` pada `templateSlots` dengan jam resmi dari panitia, lalu ubah `comingSoonTitle` jika jadwal sudah dipublikasikan.
- **Mengganti Musik Latar:** Letakkan file audio `.mp3` atau `.wav` ke dalam folder `public/music/`, lalu perbarui nilai `MUSIC_CONFIG.src` pada `src/data/games.js`.
