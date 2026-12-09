// ============================================================================
// CENTRALIZED DATA CONFIGURATION – CHRISTMAS FUN GAMES 2026
// SD DIAN HARAPAN DAAN MOGOT – CHRISTMAS CELEBRATION 2026
//
// Update PIC names, station assignments, participants, equipment, rules,
// locations, durations, or class schedules here without touching components.
// ============================================================================

export const EVENT_INFO = {
  title: 'CHRISTMAS FUN GAMES',
  subtitle: 'Celebrate the Joy, Share the Love, and Play Together!',
  school: 'SD DIAN HARAPAN DAAN MOGOT',
  yearBadge: 'Christmas Celebration 2026',
  description:
    'Get ready for an exciting Christmas celebration filled with fun challenges, teamwork, laughter, and unforgettable memories!',
  dateLabel: 'Rabu, 16 Desember 2026',
  // Device local time: Year, Month (0-indexed: 11 = December), Day, Hour, Min, Sec
  targetDateArgs: [2026, 11, 16, 0, 0, 0],
  afterCountdownMessage: 'MERRY CHRISTMAS & HAPPY CELEBRATION!',
  footerHeadline: 'MERRY CHRISTMAS!',
  footerTagline: "Let's Celebrate Together!",
};

export const MUSIC_CONFIG = {
  // File .mp3 dikonversi lossless-compatible dari file asli WhatsApp Audio di public/music/
  // agar kompatibel di semua browser tanpa menghapus file asli maupun .mpeg.
  src: '/music/christmas-song.mp3',
  mpegSrc: '/music/christmas-song.mpeg',
  title: 'Christmas Song',
  defaultEnabled: false,
  volume: 0.45,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'games', label: 'Games' },
  { id: 'rules', label: 'Rules' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'locations', label: 'Locations' },
  { id: 'countdown', label: 'Countdown' },
];

export const GAMES = [
  {
    id: 'treasure-hunt',
    number: '01',
    name: 'TREASURE HUNT',
    shortTag: 'Room to Room • Christmas Clues (5–6 Pos)',
    location: 'Lapangan Dalam',
    locationZoneId: 'lapangan-dalam',
    accentColor: '#F5C542',
    badgeTone: 'gold',
    shortDescription:
      'Petualangan dengan sistem Room to Room berpindah antar ruangan pos: Grades 1–4 menyelesaikan 5 pos (Pos 1–5) dan Grades 5–6 menyelesaikan 6 pos (Pos 1–6).',
    overallPic: 'Ms. Lina',
    picLabel: 'Overall PIC',
    pic: ['Ms. Lina'],
    clueTheme: 'Christmas Clues',
    systemInfo: [
      'Treasure Hunt dilaksanakan menggunakan sistem Room to Room.',
      'Siswa berpindah dari satu ruangan ke ruangan lainnya untuk menyelesaikan tantangan.',
      'Setiap pos memiliki ruangan atau lokasi yang sudah ditentukan.',
      'Grades 1–4 mengikuti 5 pos (Pos 1–Pos 5), sedangkan Grades 5–6 mengikuti 6 pos (Pos 1–Pos 6).',
    ],
    posts: [
      { pos: 'Pos 1', room: 'Mr. Henry', gradesScope: 'Grades 1–6', isExclusive: false },
      { pos: 'Pos 2', room: 'Ms. Jess', gradesScope: 'Grades 1–6', isExclusive: false },
      { pos: 'Pos 3', room: 'Lobi SMA', gradesScope: 'Grades 1–6', isExclusive: false },
      { pos: 'Pos 4', room: 'Ms. Indah', gradesScope: 'Grades 1–6', isExclusive: false },
      { pos: 'Pos 5', room: 'Mr. Yoel', gradesScope: 'Grades 1–6', isExclusive: false },
      {
        pos: 'Pos 6',
        room: 'Ms. Lina',
        gradesScope: 'EXCLUSIVE for Grades 5–6',
        isExclusive: true,
      },
    ],
    stationSummary: {
      grades1to4: '5 stations (Pos 1–Pos 5)',
      grades5to6: '6 stations (Pos 1–Pos 6)',
    },
    participants: 'All students.',
    participantSummary: 'All students',
    participantBreakdown: [
      'Grades 1–4: 5 pos (Pos 1–Pos 5)',
      'Grades 5–6: 6 pos (Pos 1–Pos 6)',
    ],
    equipment: [],
    preparation:
      'Sistem Room to Room: siswa berpindah dari satu ruangan ke ruangan pos sesuai tabel pembagian ruangan. Grades 1–4 menyelesaikan 5 pos (Pos 1–Pos 5), sedangkan Grades 5–6 menyelesaikan 6 pos termasuk Pos 6 eksklusif bersama Ms. Lina.',
    preparationTitle: 'Ketentuan Room to Room & Jenjang Pos',
    duration: null,
    durationBadge: 'Room to Room • 5–6 Pos',
    winCondition:
      'The class that completes all assigned stations correctly in the shortest time.',
    rules: [
      'Treasure Hunt dilaksanakan menggunakan sistem Room to Room: siswa berpindah dari satu ruangan ke ruangan lainnya untuk menyelesaikan tantangan.',
      'Setiap pos memiliki ruangan atau lokasi yang sudah ditentukan sesuai pembagian ruangan panitia.',
      'Grades 1–4 will complete 5 stations (Pos 1–Pos 5).',
      'Grades 5–6 will complete 6 stations (Pos 1–Pos 5 plus Pos 6 exclusive with Ms. Lina).',
      'Students search for Christmas-themed objects and complete missions based on clues provided at each station.',
      'The winner is the class that completes all assigned stations correctly in the shortest time.',
    ],
    note: 'Ms. Lina serves as Overall PIC and leads the exclusive Pos 6 station for Grades 5–6.',
  },
  {
    id: 'volley-balon',
    number: '02',
    name: 'VOLLEY BALON',
    shortTag: 'Team Match • 2 Minutes',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#C62828',
    badgeTone: 'red',
    shortDescription:
      'Fast-paced 2-minute beach volleyball match with 10 students per class (5 male, 5 female), plus a 1-minute overtime if tied.',
    overallPic: null,
    picLabel: 'PIC',
    pic: ['Mr. Firman', 'Mr. Hendra', 'Ms. Jessica'],
    clueTheme: null,
    posts: [],
    participants: '10 students per class:',
    participantSummary: '10 students / class',
    participantBreakdown: ['5 male students', '5 female students'],
    equipment: ['Beach volleyball', 'Rafia rope', '2 volleyball poles'],
    preparation: null,
    preparationTitle: null,
    duration: '2 minutes',
    durationBadge: '2 Minutes',
    winCondition:
      'The team that scores the most points within the 2-minute duration (+1-minute overtime if tied).',
    rules: [
      'The game lasts 2 minutes.',
      'The winning class is the team that scores the most points within the 2-minute duration.',
      'If the score is tied at the end of 2 minutes, an additional 1-minute overtime will be provided.',
    ],
    note: 'Official duration is 2 minutes, with a 1-minute overtime tie-breaker if scores are equal.',
  },
  {
    id: 'halang-rintang',
    number: '03',
    name: 'HALANG RINTANG',
    shortTag: 'Obstacle Relay • 5 Minutes',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#34D399',
    badgeTone: 'emerald',
    shortDescription:
      'Agility obstacle relay where students walk, squat-walk, or jump while carrying chopsticks in a 5-minute race.',
    overallPic: null,
    picLabel: 'PIC',
    pic: ['Mr. Yoel', 'Ms. Indah', 'Ms. Maria'],
    clueTheme: null,
    posts: [],
    participants: 'Participants per class:',
    participantSummary: '12 (G1–2) / 20 (G3–6)',
    participantBreakdown: [
      'Grades 1–2: 12 students per class.',
      'Grades 3–6: 20 students per class.',
    ],
    equipment: [
      'Decker (Knee Protector) — Siswa diharapkan membawa atau memakai pelindung lutut',
      'Trays',
      'Chopsticks: 120 pieces (2 packs)',
      'PVC pipes: 6 bags',
    ],
    preparation:
      'Siswa diharapkan membawa Decker (Knee Protector) untuk melindungi lutut selama mengikuti permainan Halang Rintang.',
    preparationTitle: 'Perhatian untuk Siswa (Perlengkapan)',
    cardNotice: 'Perhatian: Bawa Decker (Knee Protector)',
    duration: '5 minutes',
    durationBadge: '5 Minutes',
    winCondition:
      'The class that collects the most chopsticks within 5 minutes, or completes the entire task first before time expires.',
    rules: [
      'The game lasts 5 minutes.',
      'Students must navigate the obstacle course by walking normally, walking while squatting, or jumping, depending on the obstacles prepared by the committee.',
      'The first student carries chopsticks while navigating the obstacle course.',
      'Upon reaching the finish line, the student places the chopsticks in the designated container.',
      'Once the first student successfully places the chopsticks in the correct location, the second student takes their turn.',
      'The process continues until the time runs out.',
      'The winner is the class that collects the most chopsticks within 5 minutes, or the class that completes the entire task first before time expires.',
    ],
    note: null,
  },
  {
    id: 'corn-hole',
    number: '04',
    name: 'CORN HOLE',
    shortTag: 'Bean Bag Target • 2 Minutes / Session',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#F5C542',
    badgeTone: 'gold',
    shortDescription:
      'Accuracy bean bag toss challenge in the Gym where classmates take turns aiming at the cornhole board during a 2-minute session.',
    overallPic: null,
    picLabel: 'PIC',
    pic: ['Mr. Putra', 'Mr. Daniel', 'Ms. Angel'],
    clueTheme: null,
    posts: [],
    participants: 'All students.',
    participantSummary: 'All students',
    participantBreakdown: [],
    equipment: ['Cornhole board', 'Bean bags'],
    preparation: null,
    preparationTitle: null,
    duration: '2 minutes per session',
    durationBadge: '2 Min / Session',
    winCondition: 'The winner is determined by the highest total score.',
    rules: [
      'The game lasts 2 minutes per session.',
      'Students line up according to their respective classes.',
      'Each student takes turns throwing a bean bag toward the cornhole board.',
      'The winner is determined by the highest total score.',
    ],
    note: null,
  },
  {
    id: 'estafet-hula-hoop',
    number: '05',
    name: 'ESTAFET HULA HOOP',
    shortTag: '3 Hula Hoops Team Relay',
    location: 'Gym',
    locationZoneId: 'gym',
    accentColor: '#C62828',
    badgeTone: 'red',
    shortDescription:
      'Team coordination relay passing 3 hula hoops sequentially from the first student to the last student in the shortest time.',
    overallPic: null,
    picLabel: 'PIC',
    pic: ['Mr. Hendry', 'Mr. Hery'],
    clueTheme: null,
    posts: [],
    participants: 'Participants per class:',
    participantSummary: '12 (G1–2) / 20 (G3–6)',
    participantBreakdown: [
      'Grades 1–2: 12 students per class.',
      'Grades 3–6: 20 students per class.',
    ],
    equipment: ['3 hula hoops'],
    preparation: null,
    preparationTitle: null,
    duration: null,
    durationBadge: '3 Hula Hoops Relay',
    winCondition:
      'The class that successfully collects all 3 hula hoops in the shortest time.',
    rules: [
      'Students line up according to their respective classes.',
      'The teacher gives the first hula hoop to the first student.',
      'Students must pass the hula hoop from the first student to the last student in line.',
      'Once the first hula hoop reaches the last student, the teacher gives the second hula hoop.',
      'Repeat the process until all 3 hula hoops have reached the last student.',
      'The winner is the class that successfully collects all 3 hula hoops in the shortest time.',
    ],
    note: null,
  },
];

// ============================================================================
// OFFICIAL LOCATIONS DATA
// ============================================================================
export const LOCATIONS_DATA = [
  {
    id: 'lapangan-dalam',
    name: 'Lapangan Dalam',
    status: 'Official Outdoor Area',
    description:
      'Koordinasi utama & titik kumpul Treasure Hunt sistem Room to Room melewati ruangan Pos 1–5 (Grades 1–4) dan Pos 1–6 (Grades 5–6).',
    games: ['Treasure Hunt'],
    gameIds: ['treasure-hunt'],
    mapPosition: { x: 28, y: 50 },
    accent: 'gold',
  },
  {
    id: 'gym',
    name: 'Gym',
    status: 'Official Indoor Arena',
    description:
      'Primary indoor sports hall hosting Volley Balon, Halang Rintang, Corn Hole, and Estafet Hula Hoop.',
    games: ['Volley Balon', 'Halang Rintang', 'Corn Hole', 'Estafet Hula Hoop'],
    gameIds: ['volley-balon', 'halang-rintang', 'corn-hole', 'estafet-hula-hoop'],
    mapPosition: { x: 72, y: 50 },
    accent: 'red',
  },
];

// ============================================================================
// OFFICIAL CLASS SCHEDULES – CHRISTMAS CELEBRATION 2026
// Separated cleanly from GAMES so committee can maintain schedules easily.
// ============================================================================
export const CLASS_SCHEDULES = {
  sectionTitle: 'CLASS SCHEDULE – CHRISTMAS CELEBRATION 2026',
  sectionSubtitle:
    'Official activity schedule for Grades 1–2, Grades 3–4, and Grades 5–6. Highlighted rows mark Treasure Hunt and Gym game sessions.',
  groups: [
    {
      id: 'grades-1-2',
      label: 'GRADES 1–2',
      subtitle: 'Lower Primary • 5 Treasure Hunt Stations',
      accent: 'gold',
      sessions: [
        {
          time: '07:15–08:25',
          activity: 'Treasure Hunt – Lapangan Dalam',
          highlight: 'treasure',
        },
        {
          time: '08:25–08:35',
          activity: 'Break – Classroom',
          highlight: 'none',
        },
        {
          time: '08:40–09:30',
          activity: 'Games – Gym',
          highlight: 'gym',
        },
        {
          time: '09:30–10:00',
          activity: 'Preparation for Dismissal',
          highlight: 'none',
        },
      ],
    },
    {
      id: 'grades-3-4',
      label: 'GRADES 3–4',
      subtitle: 'Middle Primary • 5 Treasure Hunt Stations',
      accent: 'red',
      sessions: [
        {
          time: '07:15–08:25',
          activity: 'Games – Gym',
          highlight: 'gym',
        },
        {
          time: '08:25–08:40',
          activity: 'Break – Classroom',
          highlight: 'none',
        },
        {
          time: '08:40–09:25',
          activity: 'Coloring Activity – Respective Classrooms',
          highlight: 'none',
        },
        {
          time: '09:25–10:15',
          activity: 'Treasure Hunt – Lapangan Dalam',
          highlight: 'treasure',
        },
        {
          time: '10:15–10:30',
          activity: 'Preparation for Dismissal',
          highlight: 'none',
        },
      ],
    },
    {
      id: 'grades-5-6',
      label: 'GRADES 5–6',
      subtitle: 'Upper Primary • 6 Treasure Hunt Stations (incl. Pos 6)',
      accent: 'emerald',
      sessions: [
        {
          time: '07:15–08:25',
          activity: 'Drawing Activity – Respective Classrooms',
          highlight: 'none',
        },
        {
          time: '08:25–09:25',
          activity: 'Treasure Hunt – Lapangan Dalam',
          highlight: 'treasure',
        },
        {
          time: '09:25–09:40',
          activity: 'Break – Respective Classrooms',
          highlight: 'none',
        },
        {
          time: '09:40–10:45',
          activity: 'Games – Gym',
          highlight: 'gym',
        },
        {
          time: '10:45–11:00',
          activity: 'Preparation for Dismissal',
          highlight: 'none',
        },
      ],
    },
  ],
};

// ============================================================================
// OFFICIAL CLASS ART ACTIVITIES (MEWARNAI & MENGGAMBAR)
// ============================================================================
export const CLASS_ART_ACTIVITIES = {
  sectionTitle: 'Kegiatan Mewarnai & Menggambar',
  sectionSubtitle:
    'Ketentuan pelaksanaan kegiatan di kelas masing-masing sesuai rundown serta pengumpulan 5 hasil karya terbaik.',
  items: [
    {
      id: 'mewarnai',
      title: 'Mewarnai (Coloring Activity)',
      gradesLabel: 'Grades 3–4 • 08:40–09:25',
      accent: 'gold',
      submissionTo: 'Ms. Indah',
      steps: [
        'Siswa mengikuti kegiatan mewarnai di kelas masing-masing sesuai rundown.',
        'Pilih 5 hasil karya terbaik.',
        'Kirimkan 5 hasil terbaik kepada Ms. Indah.',
      ],
    },
    {
      id: 'menggambar',
      title: 'Menggambar (Drawing Activity)',
      gradesLabel: 'Grades 5–6 • 07:15–08:25',
      accent: 'red',
      submissionTo: 'Mr. Yoel',
      steps: [
        'Siswa mengikuti kegiatan menggambar di kelas masing-masing sesuai rundown.',
        'Pilih 5 hasil karya terbaik.',
        'Kirimkan 5 hasil terbaik kepada Mr. Yoel.',
      ],
    },
  ],
};
