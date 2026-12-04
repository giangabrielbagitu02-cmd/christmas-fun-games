import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { EVENT_INFO } from '../data/games';

// Deterministic snowflake positions for smooth, zero-layout-shift GPU animation
const SNOWFLAKES = Array.from({ length: 28 }, (_, idx) => ({
  id: idx,
  left: `${(idx * 3.7 + 1.5) % 98}%`,
  size: idx % 5 === 0 ? 7 : idx % 3 === 0 ? 5 : 3.5,
  opacity: idx % 4 === 0 ? 0.65 : 0.35,
  duration: `${10 + (idx % 7) * 2.1}s`,
  delay: `${-(idx * 0.85)}s`,
  sway: `${idx % 2 === 0 ? 22 : -22}px`,
}));

const TWINKLE_STARS = [
  { id: 's1', top: '14%', left: '8%', delay: '0s', size: 14 },
  { id: 's2', top: '26%', left: '89%', delay: '0.9s', size: 16 },
  { id: 's3', top: '44%', left: '6%', delay: '1.6s', size: 12 },
  { id: 's4', top: '62%', left: '93%', delay: '0.4s', size: 14 },
  { id: 's5', top: '80%', left: '11%', delay: '1.2s', size: 15 },
  { id: 's6', top: '88%', left: '86%', delay: '2.1s', size: 12 },
];

const LIGHT_BULBS = Array.from({ length: 24 }, (_, idx) => {
  const palette = ['#F5C542', '#C62828', '#34D399', '#FFFFFF'];
  return {
    id: idx,
    color: palette[idx % palette.length],
    phaseClass: idx % 2 === 0 ? 'bulb-a' : 'bulb-b',
  };
});

export function ChristmasLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto max-w-[1600px] overflow-hidden px-3"
    >
      <div className="flex items-start justify-between">
        {LIGHT_BULBS.map((bulb, idx) => (
          <div
            key={bulb.id}
            className={`flex flex-col items-center ${idx > 12 ? 'hidden sm:flex' : 'flex'}`}
          >
            <div className="h-1.5 w-[1.5px] bg-gold/40" />
            <div className="h-1 w-2 rounded-t-sm bg-emerald-950 border border-white/15" />
            <span
              className={`${bulb.phaseClass} block h-2.5 w-2 rounded-b-full rounded-t-sm`}
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 3px 10px 1px ${bulb.color}99`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SnowfallLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake-particle absolute top-0 rounded-full bg-snow-white"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            boxShadow: flake.size >= 6 ? '0 0 8px rgba(255,255,255,0.65)' : 'none',
            '--snow-duration': flake.duration,
            '--snow-delay': flake.delay,
            '--snow-sway': flake.sway,
          }}
        />
      ))}

      {TWINKLE_STARS.map((star) => (
        <span
          key={star.id}
          className="star-sparkle absolute text-gold/70"
          style={{
            top: star.top,
            left: star.left,
            animationDelay: star.delay,
          }}
        >
          <Sparkles style={{ width: star.size, height: star.size }} strokeWidth={1.75} />
        </span>
      ))}
    </div>
  );
}

export function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg px-6 text-center"
          role="status"
          aria-live="polite"
          aria-label="Memuat Christmas Fun Games"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <div className="relative mb-5 h-28 w-28 overflow-hidden rounded-full border-2 border-gold/50 bg-dark-bg shadow-gold-glow">
              <img
                src="/images/christmas-crest.jpg"
                alt="Logo Christmas Celebration SD Dian Harapan Daan Mogot"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="font-display text-xl font-bold tracking-wide text-snow-white sm:text-2xl">
              {EVENT_INFO.title}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              {EVENT_INFO.school}
            </p>
            <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="h-full w-full rounded-full bg-gradient-to-r from-christmas-red via-gold to-forest-green"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Kembali ke atas halaman"
          title="Back to Top"
          className="fixed bottom-6 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-pine-card/90 text-gold shadow-gold-glow backdrop-blur-md transition-colors hover:bg-christmas-red hover:text-snow-white hover:border-christmas-red"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
