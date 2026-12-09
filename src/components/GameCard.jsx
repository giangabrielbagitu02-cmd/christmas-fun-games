import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Clock, MapPin, ShieldAlert, Users } from 'lucide-react';
import GameVisuals from './GameVisuals';

const TONE_CLASSES = {
  gold: {
    badge: 'border-gold/45 bg-gold/15 text-gold',
    button: 'bg-gold text-dark-bg hover:bg-[#ffd663]',
    ring: 'hover:border-gold/60',
  },
  red: {
    badge: 'border-christmas-red/50 bg-christmas-red/20 text-[#ffb4b4]',
    button: 'bg-christmas-red text-snow-white hover:bg-[#d32f2f]',
    ring: 'hover:border-christmas-red/65',
  },
  emerald: {
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    button: 'bg-forest-green text-snow-white border border-emerald-400/40 hover:bg-[#196939]',
    ring: 'hover:border-emerald-400/60',
  },
};

export default function GameCard({ game, index, onSelect }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 22 });

  // Subtle 3D tilt bounded to ±6 degrees
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const tone = TONE_CLASSES[game.badgeTone] || TONE_CLASSES.gold;

  return (
    <div className="perspective-stage h-full">
      <motion.article
        initial={{ y: 18 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -6 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => onSelect(game)}
        className={`glass-card group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl p-5 transition-colors duration-300 sm:p-6 ${tone.ring}`}
      >
        {/* Top Row: Game Number & Location Badge */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold tracking-wider ${tone.badge}`}
            >
              GAME {game.number}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-dark-bg/70 px-3 py-1 text-xs font-semibold text-snow-muted">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {game.location}
            </span>
          </div>

          {/* Game Title & Tag */}
          <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-snow-white transition-colors group-hover:text-gold">
            {game.name}
          </h3>
          <p className="mt-1 text-xs font-semibold tracking-wide text-gold/90">
            {game.shortTag}
          </p>

          {/* Interactive Thematic Preview */}
          <div className="mt-4">
            <GameVisuals game={game} variant="card" />
          </div>

          {/* Description */}
          <p className="mt-4 text-sm leading-relaxed text-snow-muted">
            {game.shortDescription}
          </p>
        </div>

        {/* Bottom Metadata: Participants, Duration (if applicable), PIC & VIEW DETAILS */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-snow-muted">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{game.participantSummary}</span>
            </span>
            {game.duration && (
              <span className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-dark-bg/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-gold">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {game.duration}
              </span>
            )}
          </div>

          <p className="mb-3 truncate text-xs text-snow-muted">
            <span className="font-semibold text-snow-white">
              {game.overallPic ? 'Overall PIC' : 'PIC'}:
            </span>{' '}
            {game.pic.join(', ')}
          </p>

          {game.cardNotice && (
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-gold/45 bg-gold/15 px-3 py-2 text-xs font-semibold text-gold">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{game.cardNotice}</span>
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
            className={`flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold tracking-wider transition-all ${tone.button}`}
          >
            <span>VIEW DETAILS</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    </div>
  );
}
