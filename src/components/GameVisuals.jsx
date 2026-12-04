import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Clock,
  Footprints,
  Gift,
  MapPin,
  Play,
  RotateCcw,
  ShieldCheck,
  Target,
  Timer,
  Trophy,
} from 'lucide-react';

// ============================================================================
// 1. TREASURE HUNT VISUAL: Peta Harta Karun, 5 Checkpoint Berurutan, & Peti Hadiah
// ============================================================================
function TreasureHuntVisual({ variant = 'card', game }) {
  const [activePos, setActivePos] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const posts = game?.posts || [];

  useEffect(() => {
    if (!autoPlay) return undefined;
    const interval = setInterval(() => {
      setActivePos((prev) => (prev + 1) % 5);
    }, variant === 'modal' ? 2000 : 1800);
    return () => clearInterval(interval);
  }, [autoPlay, variant]);

  const nodes = [
    { x: 14, y: 74, label: '1' },
    { x: 32, y: 36, label: '2' },
    { x: 52, y: 66, label: '3' },
    { x: 70, y: 30, label: '4' },
    { x: 88, y: 58, label: '5' },
  ];

  const progressRatio = (activePos + 1) / 5;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[#08221b] p-3.5 sm:p-4">
      {/* Subtle Cartographic Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,197,66,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,197,66,0.22) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative flex items-center justify-between gap-2 pb-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-gold uppercase">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Peta 5 Pos Natal
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-christmas-red/85 px-2.5 py-0.5 text-[11px] font-bold text-snow-white">
          <Gift className="h-3 w-3 text-gold" aria-hidden="true" />
          Treasure Chest
        </span>
      </div>

      {/* SVG Trail Map */}
      <div className={`relative w-full ${variant === 'modal' ? 'h-44' : 'h-32'}`}>
        <svg viewBox="0 0 100 90" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Base Dashed Trail */}
          <path
            d="M 14 74 Q 23 48, 32 36 T 52 66 T 70 30 T 88 58"
            fill="none"
            stroke="rgba(245, 197, 66, 0.28)"
            strokeWidth="1.8"
            strokeDasharray="2.5 2.5"
          />
          {/* Animated Active Golden Progress Trail */}
          <motion.path
            d="M 14 74 Q 23 48, 32 36 T 52 66 T 70 30 T 88 58"
            fill="none"
            stroke="#F5C542"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: progressRatio }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        </svg>

        {/* 5 Interactive Checkpoints */}
        {nodes.map((node, index) => {
          const isReached = index <= activePos;
          const isCurrent = index === activePos;
          return (
            <button
              key={node.label}
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setActivePos(index);
              }}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              aria-label={`Pos ${node.label}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-xs font-bold transition-all ${
                isCurrent
                  ? 'scale-110 border-snow-white bg-gold text-dark-bg shadow-gold-glow'
                  : isReached
                  ? 'border-gold bg-forest-green text-gold'
                  : 'border-white/25 bg-dark-bg/90 text-snow-muted'
              }`}
            >
              {index === 4 ? <Trophy className="h-3.5 w-3.5" /> : node.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Checkpoint Info in Modal */}
      {variant === 'modal' && posts[activePos] && (
        <div className="relative mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/25 bg-dark-bg/85 px-3.5 py-2.5">
          <div>
            <p className="text-xs font-bold text-gold">
              {posts[activePos].pos} — Clue Natal
            </p>
            <p className="text-sm font-medium text-snow-white">
              Petugas: {posts[activePos].officers}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-gold/40 bg-forest-green/60 px-3 py-1.5 text-xs font-semibold text-gold hover:bg-forest-green"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{autoPlay ? 'Jeda Jalur' : 'Putar Jalur'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. VOLLEY BALON VISUAL: Net Voli, Balon Bergerak, Digital Scoreboard & Timer
// ============================================================================
function VolleyBalonVisual({ variant = 'card' }) {
  const [scoreA, setScoreA] = useState(12);
  const [scoreB, setScoreB] = useState(10);
  const [secondsLeft, setSecondsLeft] = useState(300); // 5 menit = 300 detik
  const [overtimeMode, setOvertimeMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) return overtimeMode ? 60 : 300;
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [overtimeMode]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const triggerTieDemo = () => {
    setScoreA(14);
    setScoreB(14);
    setOvertimeMode(true);
    setSecondsLeft(60);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-christmas-red/40 bg-[#09201a] p-3.5 sm:p-4">
      {/* Digital Scoreboard Header */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-dark-bg/90 px-3 py-2 font-mono tabular-nums">
        <div className="text-center">
          <span className="block text-[10px] font-semibold text-snow-muted">TIM A</span>
          <span className="text-lg font-bold text-gold">{String(scoreA).padStart(2, '0')}</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gold">
            <Timer className="h-3 w-3" aria-hidden="true" />
            {overtimeMode ? 'SERI +1 MIN' : 'WAKTU 5 MIN'}
          </span>
          <span className="text-base font-bold tracking-widest text-christmas-red">
            {mins}:{secs}
          </span>
        </div>

        <div className="text-center">
          <span className="block text-[10px] font-semibold text-snow-muted">TIM B</span>
          <span className="text-lg font-bold text-snow-white">{String(scoreB).padStart(2, '0')}</span>
        </div>
      </div>

      {/* Animated Balloon Volleyball Court */}
      <div className={`relative mt-2.5 flex items-end justify-center ${variant === 'modal' ? 'h-32' : 'h-24'}`}>
        {/* Court Floor Line */}
        <div className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gold/40" />

        {/* Center Volleyball Net */}
        <div className="relative z-10 flex h-[78%] w-1.5 flex-col items-center justify-between rounded-t bg-snow-white/80">
          <div className="h-full w-full bg-gradient-to-b from-gold via-white/80 to-white/40" />
        </div>

        {/* Left Side Animated Crimson Balloon */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: [-42, 0, 42, 0, -42],
            y: [-16, -46, -12, -48, -16],
          }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 flex flex-col items-center"
        >
          <div className="h-8 w-6 rounded-full border border-white/40 bg-gradient-to-br from-[#ef5350] to-christmas-red shadow-red-glow" />
          <div className="h-3 w-[1px] bg-white/50" />
        </motion.div>

        {/* Right Side Animated Gold Balloon */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: [38, 12, 46, 20, 38],
            y: [-6, -24, -10, -28, -6],
          }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-5 flex flex-col items-center"
        >
          <div className="h-7 w-[22px] rounded-full border border-white/40 bg-gradient-to-br from-[#ffe082] to-gold shadow-gold-glow" />
          <div className="h-2.5 w-[1px] bg-white/50" />
        </motion.div>
      </div>

      {variant === 'modal' && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setScoreA((s) => s + 1)}
              className="min-h-[36px] cursor-pointer rounded-lg border border-gold/40 bg-forest-green/70 px-3 py-1 text-xs font-bold text-gold hover:bg-forest-green"
            >
              +1 Tim A
            </button>
            <button
              type="button"
              onClick={() => setScoreB((s) => s + 1)}
              className="min-h-[36px] cursor-pointer rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-snow-white hover:bg-white/20"
            >
              +1 Tim B
            </button>
          </div>
          <button
            type="button"
            onClick={triggerTieDemo}
            className="min-h-[36px] cursor-pointer rounded-lg bg-christmas-red/90 px-3 py-1 text-xs font-bold text-snow-white hover:bg-christmas-red"
          >
            Simulasi Seri (+1 Menit)
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. HALANG RINTANG VISUAL: Lintasan Rintangan, Sumpit, & Stopwatch Digital
// ============================================================================
function HalangRintangVisual({ variant = 'card' }) {
  const [runCycle, setRunCycle] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setElapsedSec((prev) => (prev >= 300 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/30 bg-[#08221b] p-3.5 sm:p-4">
      {/* Top Stopwatch & Knee Pad Notice */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-dark-bg/90 px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-emerald-300">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {mins}:{secs} / 05:00
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-gold border border-gold/30">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Bawa Deker Lutut
        </span>
      </div>

      {/* Animated Obstacle Track */}
      <div className={`relative mt-3 rounded-xl border border-white/10 bg-dark-bg/65 px-3 py-3 ${variant === 'modal' ? 'h-32' : 'h-24'}`}>
        {/* Track Floor */}
        <div className="absolute inset-x-4 bottom-3 h-1 rounded-full bg-emerald-500/35" />

        {/* 3 Obstacle Zones */}
        <div className="relative flex h-full items-end justify-between px-2 pb-1 text-[10px] font-semibold text-snow-muted">
          <div className="flex flex-col items-center gap-1">
            <Footprints className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Jalan</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-4 w-8 border-2 border-b-0 border-gold/85 bg-gold/15" />
            <span>Jongkok</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-6 w-2 rounded-t bg-christmas-red" />
            <span>Loncat</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            {/* Chopsticks Cup Target */}
            <div className="relative flex h-6 w-5 items-end justify-center rounded-b-md border border-gold bg-gold/20">
              <div className="h-7 w-0.5 -rotate-12 bg-gold" />
              <div className="h-7 w-0.5 rotate-12 bg-snow-white" />
            </div>
            <span className="text-gold">Sumpit</span>
          </div>
        </div>

        {/* Animated Runner Carrying Chopstick */}
        <motion.div
          key={runCycle}
          aria-hidden="true"
          animate={{
            left: ['8%', '34%', '62%', '86%', '8%'],
            bottom: ['18px', '10px', '32px', '18px', '18px'],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute flex items-center gap-1 rounded-full border border-gold bg-christmas-red px-2 py-1 text-[10px] font-bold text-snow-white shadow-red-glow"
        >
          <span className="h-2 w-2 rounded-full bg-gold" />
          <span className="h-0.5 w-3 bg-gold" />
        </motion.div>
      </div>

      {variant === 'modal' && (
        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-snow-muted">
          <span>Estafet sumpit: jalan, berjongkok, dan melompat.</span>
          <button
            type="button"
            onClick={() => setRunCycle((c) => c + 1)}
            className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-forest-green/70 px-3 py-1 font-bold text-emerald-200 hover:bg-forest-green"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ulangi Animasi</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. CORN HOLE VISUAL: Papan Corn Hole, Bean Bag Melayang, Target & Scoreboard
// ============================================================================
function CornHoleVisual({ variant = 'card' }) {
  const [score, setScore] = useState(12);
  const [throws, setThrows] = useState(0);
  const [lastHit, setLastHit] = useState('+3 Hole!');

  const handleThrow = () => {
    const isHole = throws % 2 === 0;
    setThrows((t) => t + 1);
    setScore((s) => s + (isHole ? 3 : 1));
    setLastHit(isHole ? '+3 Masuk Lubang!' : '+1 Papan!');
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[#08221b] p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-dark-bg/90 px-3 py-1.5 font-mono tabular-nums">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold">
          <Target className="h-3.5 w-3.5" aria-hidden="true" />
          SESI 03:00
        </span>
        <span className="text-sm font-bold text-snow-white">
          SKOR: <span className="text-gold">{String(score).padStart(2, '0')}</span>
        </span>
      </div>

      {/* Corn Hole Arena */}
      <div className={`relative mt-2.5 flex items-center justify-between px-4 ${variant === 'modal' ? 'h-32' : 'h-24'}`}>
        {/* Launch Zone */}
        <div className="flex flex-col items-center gap-1">
          <div className="h-3.5 w-5 rounded bg-christmas-red border border-gold/60 shadow-red-glow" />
          <span className="text-[10px] font-semibold text-snow-muted">Lempar</span>
        </div>

        {/* Flying Bean Bag Arc */}
        <motion.div
          key={throws}
          aria-hidden="true"
          initial={{ x: 0, y: 12, rotate: 0, opacity: 1 }}
          animate={
            variant === 'modal' && throws > 0
              ? { x: [0, 72, 136], y: [12, -38, 0], rotate: [0, 180, 360], opacity: [1, 1, 0.2] }
              : { x: [0, 68, 128, 0], y: [10, -34, 2, 10], rotate: [0, 180, 360, 0] }
          }
          transition={{
            duration: variant === 'modal' && throws > 0 ? 0.85 : 3.2,
            repeat: variant === 'modal' && throws > 0 ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="h-4 w-5 rounded-md border border-gold bg-christmas-red shadow-red-glow"
        />

        {/* Slanted Corn Hole Board with Glowing Target */}
        <div className="relative flex h-16 w-24 -skew-y-6 items-center justify-center rounded-xl border-2 border-gold/70 bg-gradient-to-br from-forest-green to-[#0a2f1f] shadow-gold-glow">
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-gold bg-dark-bg"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
          </motion.div>
        </div>
      </div>

      {variant === 'modal' && (
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-gold">{lastHit}</span>
          <button
            type="button"
            onClick={handleThrow}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-christmas-red px-3.5 py-1.5 text-xs font-bold text-snow-white shadow-red-glow hover:bg-[#d32f2f]"
          >
            <Target className="h-3.5 w-3.5" />
            <span>Lempar Bean Bag!</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. ESTAFET HULA HOOP VISUAL: Barisan Siswa, 3 Hula Hoop Berwarna, Progress Bar
// ============================================================================
function EstafetHulaHoopVisual({ variant = 'card' }) {
  const [hoopIndex, setHoopIndex] = useState(0); // 0, 1, 2
  const [studentStep, setStudentStep] = useState(0); // 0..4

  const hoopColors = [
    { name: 'Hoop Merah', hex: '#C62828' },
    { name: 'Hoop Emas', hex: '#F5C542' },
    { name: 'Hoop Hijau', hex: '#34D399' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStudentStep((prev) => {
        if (prev >= 4) {
          setHoopIndex((h) => (h + 1) % 3);
          return 0;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, []);

  const totalProgress = Math.round(((hoopIndex * 5 + studentStep + 1) / 15) * 100);
  const activeColor = hoopColors[hoopIndex];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-christmas-red/35 bg-[#08221b] p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-gold">
          Estafet 3 Hula Hoop
        </span>
        <span className="font-mono text-xs font-bold tabular-nums text-snow-white">
          Hoop {hoopIndex + 1}/3 ({totalProgress}%)
        </span>
      </div>

      {/* Line of 5 Student Figures + Moving Hula Hoop */}
      <div className={`relative mt-2.5 flex items-center justify-between px-3 ${variant === 'modal' ? 'h-24' : 'h-16'}`}>
        {[0, 1, 2, 3, 4].map((idx) => {
          const hasHoop = idx === studentStep;
          return (
            <div key={idx} className="relative flex flex-col items-center">
              {/* Stylized Student Head & Torso */}
              <div className="h-3 w-3 rounded-full bg-snow-white/90" />
              <div className="mt-1 h-5 w-3.5 rounded-t-md bg-forest-green border border-white/25" />

              {/* Animated Moving Hula Hoop Ring */}
              {hasHoop && (
                <motion.div
                  layoutId={`active-hoop-${variant}`}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="absolute -inset-1.5 rounded-full border-[3px]"
                  style={{
                    borderColor: activeColor.hex,
                    boxShadow: `0 0 12px ${activeColor.hex}99`,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* 3 Colored Hoop Progress Indicators */}
      <div className="mt-2 space-y-1.5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-dark-bg/90">
          <motion.div
            animate={{ width: `${totalProgress}%` }}
            transition={{ duration: 0.35 }}
            className="h-full rounded-full"
            style={{ backgroundColor: activeColor.hex }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-snow-muted">
          {hoopColors.map((h, i) => (
            <span
              key={h.name}
              className="inline-flex items-center gap-1 font-semibold"
              style={{ color: i <= hoopIndex ? h.hex : '#9bb8ac' }}
            >
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              {h.name}
            </span>
          ))}
        </div>
      </div>

      {variant === 'modal' && (
        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-snow-muted">
          <span>Hoop berikutnya diberikan setelah hoop sebelumnya sampai di ujung.</span>
          <button
            type="button"
            onClick={() => {
              setHoopIndex(0);
              setStudentStep(0);
            }}
            className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-gold/40 bg-forest-green/70 px-3 py-1 font-bold text-gold hover:bg-forest-green"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function GameVisuals({ game, variant = 'card' }) {
  switch (game?.id) {
    case 'treasure-hunt':
      return <TreasureHuntVisual game={game} variant={variant} />;
    case 'volley-balon':
      return <VolleyBalonVisual variant={variant} />;
    case 'halang-rintang':
      return <HalangRintangVisual variant={variant} />;
    case 'corn-hole':
      return <CornHoleVisual variant={variant} />;
    case 'estafet-hula-hoop':
      return <EstafetHulaHoopVisual variant={variant} />;
    default:
      return (
        <div className="flex h-24 items-center justify-center rounded-2xl border border-white/15 bg-dark-bg/70">
          <Award className="h-8 w-8 text-gold" />
        </div>
      );
  }
}
