import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Package,
  Palette,
  PenTool,
  ScrollText,
  Sparkles,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import { CLASS_ART_ACTIVITIES, CLASS_SCHEDULES, GAMES } from '../data/games';

const SCHEDULE_ACCENTS = {
  gold: {
    border: 'border-gold/45',
    badge: 'bg-gold/20 text-gold border-gold/45',
    dot: 'bg-gold',
  },
  red: {
    border: 'border-christmas-red/50',
    badge: 'bg-christmas-red/25 text-[#ffb4b4] border-christmas-red/50',
    dot: 'bg-christmas-red',
  },
  emerald: {
    border: 'border-emerald-400/45',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/45',
    dot: 'bg-emerald-400',
  },
};

export default function RulesAndSchedule({ onSelectGame }) {
  const [selectedTabId, setSelectedTabId] = useState(GAMES[0].id);
  const [selectedGradeFilter, setSelectedGradeFilter] = useState('all');

  const activeGame = GAMES.find((g) => g.id === selectedTabId) || GAMES[0];
  const standardStations = activeGame.posts.filter((p) => !p.isExclusive);
  const exclusiveStations = activeGame.posts.filter((p) => p.isExclusive);

  const visibleScheduleGroups =
    selectedGradeFilter === 'all'
      ? CLASS_SCHEDULES.groups
      : CLASS_SCHEDULES.groups.filter((g) => g.id === selectedGradeFilter);

  return (
    <>
      {/* ================================================================== */}
      {/* RULES & SCOREBOARD CRITERIA SECTION                                */}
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
              Select a game below to review official rules, participant counts, required equipment, PIC assignments, and winner criteria.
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
                      Location: {activeGame.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-snow-white">
                      <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      {activeGame.duration ? `Duration: ${activeGame.duration}` : activeGame.durationBadge}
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
                  <span>Open Visual &amp; Details</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                {/* Left: Rules & Equipment */}
                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <ScrollText className="h-4 w-4" aria-hidden="true" />
                      Official Game Rules
                    </h4>
                    <ol className="mt-3 space-y-3">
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
                  </div>

                  {activeGame.equipment && activeGame.equipment.length > 0 && (
                    <div className="rounded-2xl border border-white/12 bg-dark-bg/60 p-4">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                        <Package className="h-4 w-4" aria-hidden="true" />
                        Equipment
                      </h4>
                      <ul
                        className={`mt-2.5 grid gap-2 ${
                          activeGame.equipment.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                        }`}
                      >
                        {activeGame.equipment.map((eq) => (
                          <li
                            key={eq}
                            className="flex items-start gap-2 rounded-xl border border-white/10 bg-pine-card/70 px-3 py-2 text-sm text-snow-white"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                            <span>{eq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeGame.note && (
                    <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-forest-green/35 p-4 text-sm text-snow-white">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <span className="font-bold text-gold">Note: </span>
                        {activeGame.note}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Preparation, PIC, Participants, Stations & Winner Criteria */}
                <div className="space-y-4 lg:col-span-5">
                  {activeGame.preparation && (
                    <div className="flex items-start gap-3 rounded-2xl border border-gold/55 bg-gold/15 p-4">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gold">
                          {activeGame.preparationTitle || 'Preparation Notice'}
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
                      {activeGame.overallPic ? 'Overall PIC' : 'Assigned Teachers (PIC)'}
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
                      Participants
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
                        Pembagian Ruangan ({activeGame.clueTheme})
                      </h4>
                      <p className="mt-1.5 text-xs text-snow-muted">
                        Sistem Room to Room: berpindah antar ruangan pos.
                      </p>

                      <div className="mt-2.5 overflow-hidden rounded-xl border border-white/12 bg-pine-card/65">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/12 bg-dark-bg/85 uppercase tracking-wider text-gold">
                              <th scope="col" className="px-3 py-2 font-mono font-bold">
                                Pos
                              </th>
                              <th scope="col" className="px-3 py-2 font-bold">
                                Ruangan
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {standardStations.map((p) => (
                              <tr key={p.pos}>
                                <td className="whitespace-nowrap px-3 py-2 font-mono font-bold text-gold">
                                  {p.pos}
                                </td>
                                <td className="px-3 py-2 font-semibold text-snow-white">
                                  {p.room}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-2.5 space-y-2">
                        {exclusiveStations.map((p) => (
                          <div
                            key={p.pos}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-christmas-red/60 bg-christmas-red/20 px-3 py-2.5 text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-christmas-red px-2 py-0.5 font-mono font-bold text-snow-white">
                                {p.pos}
                              </span>
                              <span className="font-bold text-gold">
                                {p.gradesScope}
                              </span>
                            </div>
                            <span className="font-bold text-snow-white">
                              {p.room}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl border border-christmas-red/40 bg-christmas-red/15 p-4">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                      Winner Criteria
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
      {/* OFFICIAL CLASS SCHEDULES SECTION                                   */}
      {/* ================================================================== */}
      <section id="schedule" className="relative z-20 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/45 bg-gold/15 text-gold shadow-gold-glow">
              <CalendarClock className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl">
              {CLASS_SCHEDULES.sectionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-snow-muted sm:text-base">
              {CLASS_SCHEDULES.sectionSubtitle}
            </p>
          </motion.div>

          {/* Grade-Based Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Filter jadwal berdasarkan jenjang kelas"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGradeFilter === 'all'}
              onClick={() => setSelectedGradeFilter('all')}
              className={`min-h-[44px] cursor-pointer rounded-full border px-5 py-2 text-xs font-extrabold tracking-wider transition-all sm:text-sm ${
                selectedGradeFilter === 'all'
                  ? 'border-gold bg-gold text-dark-bg shadow-gold-glow'
                  : 'border-white/20 bg-pine-card/75 text-snow-white hover:border-gold/50 hover:text-gold'
              }`}
            >
              ALL GRADES
            </button>
            {CLASS_SCHEDULES.groups.map((group) => {
              const active = selectedGradeFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGradeFilter(group.id)}
                  className={`min-h-[44px] cursor-pointer rounded-full border px-5 py-2 text-xs font-extrabold tracking-wider transition-all sm:text-sm ${
                    active
                      ? 'border-christmas-red bg-christmas-red text-snow-white shadow-red-glow'
                      : 'border-white/20 bg-pine-card/75 text-snow-white hover:border-gold/50 hover:text-gold'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Three Separate Official Schedule Cards */}
          <div
            className={`mt-8 grid gap-6 ${
              visibleScheduleGroups.length === 1
                ? 'mx-auto max-w-xl grid-cols-1'
                : 'grid-cols-1 lg:grid-cols-3'
            }`}
          >
            {visibleScheduleGroups.map((group, idx) => {
              const accent = SCHEDULE_ACCENTS[group.accent] || SCHEDULE_ACCENTS.gold;
              return (
                <motion.div
                  key={group.id}
                  initial={{ y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`glass-card flex flex-col justify-between rounded-3xl border p-5 sm:p-6 ${accent.border}`}
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3 border-b border-white/12 pb-4">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-extrabold tracking-wider ${accent.badge}`}
                        >
                          <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden="true" />
                          {group.label}
                        </span>
                        <p className="mt-2 text-xs font-medium text-snow-muted">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Time Slots List */}
                    <ul className="mt-4 space-y-3">
                      {group.sessions.map((session) => {
                        const isTreasure = session.highlight === 'treasure';
                        const isGym = session.highlight === 'gym';
                        const rowStyle = isTreasure
                          ? 'border-gold/55 bg-gold/15'
                          : isGym
                          ? 'border-christmas-red/55 bg-christmas-red/18'
                          : 'border-white/10 bg-dark-bg/70';

                        return (
                          <li
                            key={`${group.id}-${session.time}`}
                            className={`rounded-2xl border p-3.5 transition-colors ${rowStyle}`}
                          >
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                              <span
                                className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                                  isTreasure
                                    ? 'bg-gold text-dark-bg'
                                    : isGym
                                    ? 'bg-christmas-red text-snow-white'
                                    : 'border border-white/15 bg-pine-card text-snow-muted'
                                }`}
                              >
                                <Clock className="h-3 w-3" aria-hidden="true" />
                                {session.time}
                              </span>

                              {(isTreasure || isGym) && (
                                <span
                                  className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                                    isTreasure
                                      ? 'bg-dark-bg/75 text-gold border border-gold/40'
                                      : 'bg-dark-bg/75 text-[#ffb4b4] border border-christmas-red/50'
                                  }`}
                                >
                                  {isTreasure
                                    ? session.activity.includes('Room to Room')
                                      ? 'Room to Room'
                                      : 'Lapangan Dalam'
                                    : 'Gym Games'}
                                </span>
                              )}
                            </div>

                            <p
                              className={`mt-2 text-sm font-bold ${
                                isTreasure
                                  ? 'text-gold'
                                  : isGym
                                  ? 'text-snow-white'
                                  : 'text-snow-white/90'
                              }`}
                            >
                              {session.activity}
                            </p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ============================================================== */}
          {/* KEGIATAN MEWARNAI & MENGGAMBAR (PENYAMPAIAN KARYA TERBAIK)     */}
          {/* ============================================================== */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12"
          >
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-snow-white sm:text-3xl">
                {CLASS_ART_ACTIVITIES.sectionTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-snow-muted sm:text-base">
                {CLASS_ART_ACTIVITIES.sectionSubtitle}
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {CLASS_ART_ACTIVITIES.items.map((activity) => {
                const isColoring = activity.id === 'mewarnai';
                const IconComponent = isColoring ? Palette : PenTool;
                const accentBorder = isColoring
                  ? 'border-gold/45'
                  : 'border-christmas-red/50';
                const badgeStyle = isColoring
                  ? 'bg-gold/20 text-gold border-gold/45'
                  : 'bg-christmas-red/25 text-[#ffb4b4] border-christmas-red/50';
                const recipientBox = isColoring
                  ? 'border-gold/50 bg-gold/15 text-gold'
                  : 'border-christmas-red/55 bg-christmas-red/20 text-snow-white';

                return (
                  <div
                    key={activity.id}
                    className={`glass-card flex flex-col justify-between rounded-3xl border p-5 sm:p-6 ${accentBorder}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${badgeStyle}`}
                          >
                            <IconComponent className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <h4 className="font-display text-xl font-extrabold text-snow-white">
                              {activity.title}
                            </h4>
                            <p className="font-mono text-xs font-semibold text-gold">
                              {activity.gradesLabel}
                            </p>
                          </div>
                        </div>
                      </div>

                      <ol className="mt-4 space-y-2.5">
                        {activity.steps.map((step, stepIdx) => (
                          <li
                            key={step}
                            className="flex items-start gap-3 rounded-xl border border-white/10 bg-dark-bg/65 p-3 text-sm leading-relaxed text-snow-white"
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-forest-green font-mono text-xs font-bold text-gold">
                              {stepIdx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div
                      className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${recipientBox}`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                        <Award className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        Pengumpulan 5 Karya Terbaik
                      </span>
                      <span className="rounded-lg bg-dark-bg/85 px-3 py-1 font-display text-sm font-extrabold text-gold border border-gold/35">
                        Kepada {activity.submissionTo}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
