Musik Latar Lokal – Christmas Fun Games (SD Dian Harapan Daan Mogot)

Daftar file di folder `public/music/`:
- `WhatsApp Audio 2026-12-07 at 15.29.20.wav` : File audio asli dari panitia (dipertahankan utuh).
- `christmas-song.mpeg` : Salinan bernama `christmas-song.mpeg` dari audio asli.
- `christmas-song.mp3` : Konversi MP3 standar dari audio asli untuk kompatibilitas penuh di semua browser (Chrome, Edge, Safari, Firefox, mobile) tanpa error MIME type.

Catatan:
- `MUSIC_CONFIG.src` pada `src/data/games.js` diarahkan ke `/music/christmas-song.mp3` dengan fallback `<source>` ke `/music/christmas-song.mpeg`.
- Jika ingin mengganti lagu di kemudian hari, simpan file `.mp3` baru di folder ini lalu perbarui `MUSIC_CONFIG.src` di `src/data/games.js`.
