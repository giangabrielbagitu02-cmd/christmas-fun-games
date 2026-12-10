import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  Package,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import GameVisuals from './GameVisuals';

export default function GameDetails({ game, games, onClose, onSelectGame }) {
  useEffect(() => {
    if (!game) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [game, onClose]);

  const currentIndex = game ? games.findIndex((g) => g.id === game.id) : -1;
  const prevGame =
    currentIndex >= 0
      ? games[(currentIndex - 1 + games.length) % games.length]
      : null;
  const nextGame =
    currentIndex >= 0 ? games[(currentIndex + 1) % games.length] : null;

  const standardStations = game?.posts?.filter((p) => !p.isExclusive) || [];
  const exclusiveStations = game?.posts?.filter((p) => p.isExclusive) || [];

  return (
    <AnimatePresence>
      {game && (
        <motion.div
          key="game-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-modal-title"
        >
          <motion.div
            key={game.id}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card-gold relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-card-3d"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/15 bg-dark-bg/85 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-christmas-red px-3 py-0.5 font-mono text-xs font-bold text-snow-white">
                    GAME {game.number}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-gold/10 px-3 py-0.5 text-xs font-semibold text-gold">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Location: {game.location}
                  </span>
                  {game.duration ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-snow-white">
                      <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Duration: {game.duration}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-semibold text-snow-white">
                      <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      {game.durationBadge}
                    </span>
                  )}
                </div>
                <h2
                  id="game-modal-title"
                  className="mt-2 font-display text-2xl font-extrabold text-snow-white sm:text-3xl"
                >
                  {game.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close game details"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-snow-white transition-colors hover:border-gold hover:bg-christmas-red hover:text-snow-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Interactive Special Visual */}
              <GameVisuals game={game} variant="modal" />

              {/* Preparation / Station Logic Notice */}
              {game.preparation && (
                <div className="flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold/15 p-4">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold">
                      {game.preparationTitle || 'Special Notice'}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-snow-white">
                      {game.preparation}
                    </p>
                  </div>
                </div>
              )}

              {/* PIC & Participants Grid */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/12 bg-dark-bg/65 p-4">
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                    <UserCheck className="h-4 w-4" aria-hidden="true" />
                    {game.overallPic ? 'Overall PIC' : 'Assigned Teachers (PIC)'}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-snow-white">
                    {game.pic.map((teacher) => (
                      <li key={teacher} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                        <span>{teacher}</span>
                      </li>
                    ))}
                  </ul>
                  {game.clueTheme && (
                    <div className="mt-3 border-t border-white/10 pt-2.5 text-xs text-snow-muted">
                      <span className="font-semibold text-gold">Theme:</span>{' '}
                      {game.clueTheme}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-white/12 bg-dark-bg/65 p-4">
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                    <Users className="h-4 w-4" aria-hidden="true" />
                    Participants
                  </h3>
                  <p className="mt-2.5 text-sm font-semibold text-snow-white">
                    {game.participants}
                  </p>
                  {game.participantBreakdown.length > 0 && (
                    <ul className="mt-2 space-y-1 text-sm text-snow-muted">
                      {game.participantBreakdown.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Equipment List */}
              {game.equipment && game.equipment.length > 0 && (
                <div className="rounded-2xl border border-white/12 bg-dark-bg/65 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                    <Package className="h-4 w-4" aria-hidden="true" />
                    Equipment
                  </h3>
                  <ul
                    className={`mt-3 grid gap-2 ${
                      game.equipment.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                    }`}
                  >
                    {game.equipment.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-pine-card/65 px-3.5 py-2.5 text-sm text-snow-white"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Room Allocation Table & Pos 6 (Treasure Hunt: Room to Room) */}
              {game.posts.length > 0 && (
                <div className="space-y-4 rounded-2xl border border-gold/25 bg-dark-bg/65 p-4 sm:p-5">
                  <div>
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      Pembagian Ruangan Treasure Hunt — Pos 1–5 (Grades 1–4 &amp; Grades 5–6)
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-snow-muted">
                      Sistem <span className="font-semibold text-gold">Room to Room</span>: siswa berpindah dari satu ruangan pos ke ruangan lainnya untuk menyelesaikan tantangan.
                    </p>

                    <div className="mt-3 overflow-hidden rounded-xl border border-white/15 bg-pine-card/65">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-white/15 bg-dark-bg/85 text-xs uppercase tracking-wider text-gold">
                            <th scope="col" className="px-4 py-2.5 font-mono font-bold">
                              Pos
                            </th>
                            <th scope="col" className="px-4 py-2.5 font-bold">
                              Ruangan
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {standardStations.map((post) => (
                            <tr
                              key={post.pos}
                              className="transition-colors hover:bg-white/5"
                            >
                              <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs font-bold text-gold">
                                {post.pos}
                              </td>
                              <td className="px-4 py-2.5 font-semibold text-snow-white">
                                {post.room}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {exclusiveStations.length > 0 && (
                    <div className="border-t border-white/10 pt-3">
                      <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#ffb4b4]">
                        Pos Tambahan — Khusus Grades 5–6
                      </h4>
                      {exclusiveStations.map((post) => (
                        <div
                          key={post.pos}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-christmas-red/60 bg-christmas-red/20 px-4 py-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="shrink-0 rounded-lg bg-christmas-red px-2.5 py-1 font-mono text-xs font-bold text-snow-white">
                              {post.pos}
                            </span>
                            <span className="rounded-full border border-gold/50 bg-gold/15 px-2.5 py-0.5 text-[11px] font-bold text-gold">
                              {post.gradesScope}
                            </span>
                          </div>
                          <span className="text-sm font-bold text-snow-white">
                            {post.room}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Game Rules */}
              <div className="rounded-2xl border border-white/12 bg-dark-bg/65 p-4 sm:p-5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Game Rules
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {game.rules.map((rule, idx) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 text-sm leading-relaxed text-snow-white"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-green font-mono text-xs font-bold text-gold border border-gold/30">
                        {idx + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Winner Criteria */}
              <div className="rounded-2xl border border-christmas-red/45 bg-christmas-red/15 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Winner Criteria
                </h3>
                <p className="mt-1 text-sm font-medium text-snow-white">
                  {game.winCondition}
                </p>
              </div>

              {/* Extra Note */}
              {game.note && (
                <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-forest-green/35 p-4">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold">
                      Note
                    </p>
                    <p className="mt-0.5 text-sm text-snow-white">{game.note}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer: Prev / Next Game Navigation */}
            <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-dark-bg/90 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={() => onSelectGame(prevGame)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-snow-white transition-colors hover:border-gold/50 hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{prevGame?.name}</span>
                <span className="sm:hidden">Prev</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] cursor-pointer rounded-xl bg-christmas-red px-5 py-2 text-xs font-bold text-snow-white transition-colors hover:bg-[#d32f2f]"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => onSelectGame(nextGame)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold text-snow-white transition-colors hover:border-gold/50 hover:text-gold"
              >
                <span className="hidden sm:inline">{nextGame?.name}</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
