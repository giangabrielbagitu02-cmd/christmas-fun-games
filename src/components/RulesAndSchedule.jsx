import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  ScrollText,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { GAMES, SCHEDULE_CONFIG } from '../data/games';

export default function RulesAndSchedule({ onSelectGame }) {
  const [selectedTabId, setSelectedTabId] = useState(GAMES[0].id);
  const activeGame = GAMES.find((g) => g.id === selectedTabId) || GAMES[0];

  return (
    <>
      {/* ================================================================== */}
      {/* RULES & ANIMATED SCOREBOARD SUMMARY SECTION                        */}
      {/* ================================================================== */}
      <section id="rules" className="relative z-20 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl lg:text-5xl">
              Rules &amp; Match Format
            </h2>
            <p className="mt-3 text-base text-snow-muted sm:text-lg">
              Pilih permainan di bawah ini untuk membaca peraturan lengkap, jumlah peserta, persiapan khusus, dan kriteria pemenang.
            </p>
          </motion.div>

          {/* Animated Digital Scoreboard Overview Strip */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-gold mt-10 overflow-hidden rounded-3xl p-4 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-gold" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-snow-white">
                  Christmas Scoreboard Criteria
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-gold">
                5 OFFICIAL GAMES • SD DIAN HARAPAN
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {GAMES.map((game) => {
                const isSelected = game.id === activeGame.id;
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => setSelectedTabId(game.id)}
                    className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-gold bg-forest-green/80 shadow-gold-glow'
                        : 'border-white/12 bg-dark-bg/70 hover:border-gold/40 hover:bg-dark-bg/90'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="shrink-0 font-bold text-gold">#{game.number}</span>
                        <span className="truncate rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-snow-white">
                          {game.durationBadge}
                        </span>
                      </div>
                      <p className="mt-2.5 font-display text-base font-bold text-snow-white">
                        {game.name}
                      </p>
                    </div>
                    <p className="mt-1.5 text-xs leading-snug text-snow-muted">
                      {game.location}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Rules Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="glass-card mt-6 rounded-3xl p-5 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-christmas-red px-3 py-1 font-mono text-xs font-bold text-snow-white">
                      GAME {activeGame.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Lokasi: {activeGame.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-snow-white">
                      <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      {activeGame.durationBadge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-snow-white sm:text-3xl">
                    {activeGame.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectGame(activeGame)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-xs font-extrabold tracking-wide text-dark-bg shadow-gold-glow transition-transform hover:scale-[1.02]"
                >
                  <span>Buka Simulasi &amp; Detail</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                {/* Left: Rules List */}
                <div className="lg:col-span-7">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                    <ScrollText className="h-4 w-4" aria-hidden="true" />
                    Peraturan Permainan
                  </h4>
                  <ol className="mt-4 space-y-3">
                    {activeGame.rules.map((rule, idx) => (
                      <li
                        key={rule}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-dark-bg/60 p-3.5 text-sm leading-relaxed text-snow-white"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-forest-green font-mono text-xs font-bold text-gold">
                          {idx + 1}
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ol>

                  {activeGame.note && (
                    <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gold/30 bg-forest-green/35 p-4 text-sm text-snow-white">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <span className="font-bold text-gold">Catatan: </span>
                        {activeGame.note}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: PIC, Participants, Posts/Prep & Win Condition */}
                <div className="space-y-4 lg:col-span-5">
                  {activeGame.preparation && (
                    <div className="flex items-start gap-3 rounded-2xl border border-gold/55 bg-gold/15 p-4">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gold">
                          Persiapan Khusus
                        </p>
                        <p className="mt-1 text-sm font-semibold text-snow-white">
                          {activeGame.preparation}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-white/12 bg-dark-bg/60 p-4">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <UserCheck className="h-4 w-4" aria-hidden="true" />
                      PIC Permainan
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeGame.pic.map((teacher) => (
                        <span
                          key={teacher}
                          className="rounded-lg border border-white/15 bg-pine-card px-3 py-1.5 text-sm font-semibold text-snow-white"
                        >
                          {teacher}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/12 bg-dark-bg/60 p-4">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      Peserta
                    </h4>
                    <p className="mt-2 text-sm font-semibold text-snow-white">
                      {activeGame.participants}
                    </p>
                    {activeGame.participantBreakdown.length > 0 && (
                      <ul className="mt-2 space-y-1.5 text-sm text-snow-muted">
                        {activeGame.participantBreakdown.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {activeGame.posts.length > 0 && (
                    <div className="rounded-2xl border border-gold/25 bg-dark-bg/60 p-4">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Petugas Pos (Clue: {activeGame.clueTheme})
                      </h4>
                      <div className="mt-2.5 space-y-2">
                        {activeGame.posts.map((p) => (
                          <div
                            key={p.pos}
                            className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-pine-card/80 px-3 py-2 text-xs"
                          >
                            <span className="font-mono font-bold text-gold">{p.pos}</span>
                            <span className="font-medium text-snow-white text-right">
                              {p.officers}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-christmas-red/40 bg-christmas-red/15 p-4">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                      Penentuan Pemenang
                    </h4>
                    <p className="mt-1.5 text-sm font-medium text-snow-white">
                      {activeGame.winCondition}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================================================================== */}
      {/* GAME SCHEDULE SECTION (COMING SOON – EDITABLE TIMELINE)            */}
      {/* ================================================================== */}
      <section id="schedule" className="relative z-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-gold rounded-3xl p-6 sm:p-10"
          >
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/45 bg-gold/15 text-gold shadow-gold-glow">
                <CalendarClock className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl">
                {SCHEDULE_CONFIG.comingSoonTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-snow-muted sm:text-base">
                {SCHEDULE_CONFIG.comingSoonSubtitle}
              </p>
            </div>

            {/* Editable Timeline Scaffold */}
            <div className="relative mt-10 grid gap-5 md:grid-cols-3">
              {SCHEDULE_CONFIG.templateSlots.map((slot, index) => (
                <motion.div
                  key={slot.step}
                  initial={{ y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative flex flex-col justify-between rounded-2xl border border-white/15 bg-dark-bg/75 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-gold/40 bg-gold/15 px-3 py-0.5 font-mono text-xs font-bold text-gold">
                        {slot.step}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-snow-muted">
                        <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        {slot.time}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-snow-white">
                      {slot.label}
                    </h3>
                    <p className="mt-2 text-sm text-snow-muted">{slot.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
