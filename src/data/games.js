// ============================================================================
// DATA KONFIGURASI EVENT & LIMA PERMAINAN CHRISTMAS FUN GAMES
// SD DIAN HARAPAN DAAN MOGOT – CHRISTMAS CELEBRATION 2026
//
// File ini dipisahkan dari komponen tampilan agar guru & panitia dapat dengan
// mudah memperbarui nama PIC, lokasi, peraturan, maupun jadwal acara di sini.
// ============================================================================

export const EVENT_INFO = {
  title: 'CHRISTMAS FUN GAMES',
  subtitle: 'Celebrate the Joy, Share the Love, and Play Together!',
  school: 'SD DIAN HARAPAN DAAN MOGOT',
  yearBadge: 'Christmas Celebration 2026',
  description:
    'Get ready for an exciting Christmas celebration filled with fun challenges, teamwork, laughter, and unforgettable memories!',
  dateLabel: 'Rabu, 16 Desember 2026',
  // Format lokal perangkat: Tahun, Bulan (0-indexed: 11 = Desember), Tanggal, Jam, Menit, Detik
  targetDateArgs: [2026, 11, 16, 0, 0, 0],
  afterCountdownMessage: 'MERRY CHRISTMAS & HAPPY CELEBRATION!',
  footerHeadline: 'MERRY CHRISTMAS!',
  footerTagline: "Let's Celebrate Together!",
};

export const MUSIC_CONFIG = {
  // Ganti file audio di folder public/music/ lalu sesuaikan path di bawah ini:
  src: '/music/christmas-wonderland.wav',
  title: 'Christmas Wonderland Chimes',
  defaultEnabled: false,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'games', label: 'Games' },
  { id: 'rules', label: 'Rules' },
  { id: 'locations', label: 'Locations' },
  { id: 'countdown', label: 'Countdown' },
];

export const GAMES = [
  {
    id: 'treasure-hunt',
    number: '01',
    name: 'TREASURE HUNT',
    shortTag: '5 Pos Petualangan Natal',
    location: 'Lapangan Dalam',
    locationZoneId: 'lapangan-dalam',
    accentColor: '#F5C542',
    badgeTone: 'gold',
    shortDescription:
      'Petualangan seru mencari benda bertema Natal melalui 5 pos petunjuk bersama guru-guru di setiap pemberhentian.',
    picLabel: 'PIC',
    pic: ['Ms Lina'],
    clueTheme: 'Christmas Theme',
    posts: [
      { pos: 'Pos 1', officers: 'Bu Sonya dan Zheng Laoshi' },
      { pos: 'Pos 2', officers: 'Bu Ayu dan Bu Julia' },
      { pos: 'Pos 3', officers: 'Bu Indar dan He Laoshi' },
      { pos: 'Pos 4', officers: 'Stella Laoshi dan Ella Laoshi' },
      { pos: 'Pos 5', officers: 'Ms. Santi dan Mr. Ryan' },
    ],
    participants: 'Semua siswa.',
    participantBreakdown: [],
    preparation: null,
    durationBadge: 'Pos 1 → Pos 5',
    winCondition: 'Kelas tercepat menyelesaikan seluruh misi dengan tepat dari Pos 1 sampai Pos 5.',
    rules: [
      'Guru-guru yang bertugas membuat clue adalah guru-guru yang bertugas di setiap pos.',
      'Akan terdapat 5 pos pemberhentian.',
      'Setiap pos memiliki 2 guru yang bertugas.',
      'Siswa mencari barang-barang yang berhubungan dengan tema Natal berdasarkan clue yang diberikan pada setiap pos.',
      'Pemenang adalah kelas yang paling cepat menyelesaikan seluruh misi dengan tepat dari Pos 1 sampai Pos 5.',
    ],
    note: null,
  },
  {
    id: 'volley-balon',
    number: '02',
    name: 'VOLLEY BALON',
    shortTag: 'Tim Putra & Putri • 5 Menit',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#C62828',
    badgeTone: 'red',
    shortDescription:
      'Pertandingan voli balon penuh tawa dan kerja sama tim antara 10 siswa per kelas selama 5 menit.',
    picLabel: 'PIC',
    pic: ['Mr. Firman', 'Mr. Hendra', 'Ms. Jessica'],
    clueTheme: null,
    posts: [],
    participants: '10 siswa per kelas:',
    participantBreakdown: ['5 siswa laki-laki.', '5 siswa perempuan.'],
    preparation: null,
    durationBadge: '5 Menit (+1 Menit Seri)',
    winCondition: 'Kelas dengan perolehan poin terbanyak selama permainan berlangsung.',
    rules: [
      'Permainan dilaksanakan selama 5 menit.',
      'Pemenang adalah kelas yang mendapatkan poin terbanyak selama permainan berlangsung.',
      'Apabila skor masih seri pada akhir waktu permainan, diberikan perpanjangan waktu selama 1 menit.',
    ],
    note: 'Durasi utama permainan mengikuti ketentuan 5 menit. Perpanjangan waktu 1 menit jika skor seri.',
  },
  {
    id: 'halang-rintang',
    number: '03',
    name: 'HALANG RINTANG',
    shortTag: 'Estafet Sumpit & Rintangan',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#34D399',
    badgeTone: 'emerald',
    shortDescription:
      'Tantangan ketangkasan melewati lintasan rintangan sambil membawa sumpit secara bergantian dalam 5 menit.',
    picLabel: 'PIC',
    pic: ['Mr. Yoel', 'Ms. Indah', 'Ms. Maria'],
    clueTheme: null,
    posts: [],
    participants: 'Jumlah peserta per kelas:',
    participantBreakdown: ['Kelas 1 & 2: 12 siswa.', 'Kelas 3–6: 20 siswa.'],
    preparation: 'Siswa dihimbau membawa deker sebagai pelindung lutut.',
    durationBadge: '5 Menit',
    winCondition:
      'Kelas yang mengumpulkan sumpit paling banyak dalam 5 menit atau paling cepat menyelesaikan seluruh tugas.',
    rules: [
      'Permainan dilaksanakan selama 5 menit.',
      'Siswa melewati rintangan dengan berjalan normal, berjalan sambil berjongkok, atau meloncat sesuai susunan rintangan panitia.',
      'Siswa pertama membawa sumpit sambil melewati rintangan.',
      'Sesampainya di ujung, siswa meletakkan sumpit di tempat yang sudah disediakan.',
      'Setelah siswa pertama berhasil meletakkan sumpit dengan benar, siswa kedua melanjutkan permainan. Begitu seterusnya sampai waktu habis.',
      'Pemenang adalah kelas yang berhasil mengumpulkan sumpit paling banyak dalam 5 menit atau kelas yang paling cepat menyelesaikan seluruh tugas sebelum waktu berakhir.',
    ],
    note: null,
  },
  {
    id: 'corn-hole',
    number: '04',
    name: 'CORN HOLE',
    shortTag: 'Ketepatan Lempar Bean Bag • 3 Menit',
    location: 'Belum ditentukan.',
    locationZoneId: 'tba',
    accentColor: '#F5C542',
    badgeTone: 'gold',
    shortDescription:
      'Permainan ketepatan melempar bean bag ke sasaran papan corn hole secara bergantian per kelas dalam sesi 3 menit.',
    picLabel: 'PIC',
    pic: ['Mr. Putra', 'Mr. Daniel', 'Ms. Angel'],
    clueTheme: null,
    posts: [],
    participants: 'Semua siswa.',
    participantBreakdown: [],
    preparation: null,
    durationBadge: '3 Menit / Sesi',
    winCondition: 'Pemenang ditentukan berdasarkan perolehan skor terbanyak.',
    rules: [
      'Permainan dilaksanakan selama 3 menit untuk setiap sesi.',
      'Semua siswa berbaris sesuai kelas masing-masing.',
      'Setiap siswa bergantian melempar bean bag ke arah papan corn hole.',
      'Pemenang ditentukan berdasarkan perolehan skor terbanyak.',
    ],
    note: null,
  },
  {
    id: 'estafet-hula-hoop',
    number: '05',
    name: 'ESTAFET HULA HOOP',
    shortTag: 'Estafet 3 Hula Hoop Berwarna',
    location: 'Belum ditentukan.',
    locationZoneId: 'tba',
    accentColor: '#C62828',
    badgeTone: 'red',
    shortDescription:
      'Lomba kekompakan tim mengoper tiga hula hoop dari siswa pertama hingga siswa terakhir secepat mungkin.',
    picLabel: 'PIC',
    pic: ['Mr. Hendry', 'Mr. Hery'],
    clueTheme: null,
    posts: [],
    participants: 'Jumlah peserta per kelas:',
    participantBreakdown: ['Kelas 1 & 2: 12 siswa.', 'Kelas 3–6: 20 siswa.'],
    preparation: null,
    durationBadge: '3 Hula Hoop',
    winCondition: 'Kelas yang paling cepat mengumpulkan ketiga hula hoop sampai siswa terakhir.',
    rules: [
      'Setiap siswa berbaris sesuai kelas masing-masing.',
      'Guru memberikan satu hula hoop untuk dioper dari siswa pertama sampai siswa terakhir.',
      'Ketika hula hoop pertama sudah sampai kepada siswa terakhir, guru memberikan hula hoop kedua.',
      'Proses dilanjutkan sampai ketiga hula hoop berhasil sampai kepada siswa terakhir.',
      'Pemenang adalah kelas yang paling cepat mengumpulkan ketiga hula hoop.',
    ],
    note: null,
  },
];

// ============================================================================
// DATA LOKASI PERMAINAN
// ============================================================================
export const LOCATIONS_DATA = [
  {
    id: 'lapangan-dalam',
    name: 'Lapangan Dalam',
    status: 'Terkonfirmasi',
    description: 'Area utama terbuka di dalam lingkungan sekolah untuk petualangan 5 pos.',
    games: ['Treasure Hunt'],
    gameIds: ['treasure-hunt'],
    mapPosition: { x: 24, y: 42 },
    accent: 'gold',
  },
  {
    id: 'gym',
    name: 'Gym',
    status: 'Terkonfirmasi',
    description: 'Area indoor sekolah untuk pertandingan aktif dan lintasan rintangan.',
    games: ['Volley Balon', 'Halang Rintang'],
    gameIds: ['volley-balon', 'halang-rintang'],
    mapPosition: { x: 68, y: 34 },
    accent: 'red',
  },
  {
    id: 'tba',
    name: 'Lokasi akan diumumkan',
    status: 'Menunggu Pengumuman',
    description: 'Area permainan untuk kedua lomba berikut masih dalam tahap penentuan panitia.',
    games: ['Corn Hole', 'Estafet Hula Hoop'],
    gameIds: ['corn-hole', 'estafet-hula-hoop'],
    mapPosition: { x: 52, y: 74 },
    accent: 'emerald',
  },
];

// ============================================================================
// KONFIGURASI JADWAL PERMAINAN (COMING SOON – MUDAH DIEDIT NANTI)
// Catatan: Ubah `isPublished` menjadi `true` dan isi `slots` ketika panitia
// sudah merilis jadwal resmi. Jangan menampilkan jam sebelum diumumkan.
// ============================================================================
export const SCHEDULE_CONFIG = {
  isPublished: false,
  comingSoonTitle: 'Game Schedule – Coming Soon',
  comingSoonSubtitle:
    'Jadwal resmi dan pembagian waktu setiap permainan sedang disiapkan oleh panitia Christmas Celebration SD Dian Harapan Daan Mogot.',
  // Template timeline yang dapat langsung diisi oleh panitia di kemudian hari:
  templateSlots: [
    {
      step: 'Tahap 1',
      label: 'Opening & Persiapan Barisan Kelas',
      time: 'Menunggu Pengumuman',
      note: 'Informasi waktu akan diperbarui di sini setelah rilis resmi panitia.',
    },
    {
      step: 'Tahap 2',
      label: 'Sesi Permainan Christmas Fun Games',
      time: 'Menunggu Pengumuman',
      note: 'Pembagian rotasi kelas untuk 5 permainan akan diumumkan menyusul.',
    },
    {
      step: 'Tahap 3',
      label: 'Penghitungan Skor & Penutupan Acara',
      time: 'Menunggu Pengumuman',
      note: 'Pengumuman pemenang dan perayaan Natal bersama.',
    },
  ],
};
