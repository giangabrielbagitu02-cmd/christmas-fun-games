import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, HelpCircle, MapPin, Navigation } from 'lucide-react';
import { GAMES, LOCATIONS_DATA } from '../data/games';

const ZONE_STYLE = {
  gold: {
    pill: 'border-gold/50 bg-gold/20 text-gold',
    activeCard: 'border-gold bg-forest-green/70 shadow-gold-glow',
    pin: 'bg-gold text-dark-bg border-snow-white',
  },
  red: {
    pill: 'border-christmas-red/55 bg-christmas-red/25 text-[#ffb4b4]',
    activeCard: 'border-christmas-red bg-forest-green/65 shadow-red-glow',
    pin: 'bg-christmas-red text-snow-white border-gold',
  },
  emerald: {
    pill: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200',
    activeCard: 'border-emerald-400 bg-forest-green/65 shadow-card-3d',
    pin: 'bg-emerald-400 text-dark-bg border-snow-white',
  },
};

export default function Locations({ onSelectGame }) {
  const [activeZoneId, setActiveZoneId] = useState(LOCATIONS_DATA[0].id);

  const openGameById = (gameId) => {
    const found = GAMES.find((g) => g.id === gameId);
    if (found && onSelectGame) {
      onSelectGame(found);
    }
  };

  return (
    <section id="locations" className="relative z-20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl lg:text-5xl">
            Game Locations
          </h2>
          <p className="mt-3 text-base text-snow-muted sm:text-lg">
            Kenali area pelaksanaan permainan di lingkungan SD Dian Harapan Daan Mogot. Klik pin pada peta mini atau kartu lokasi untuk melihat daftar permainannya.
          </p>
        </motion.div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Campus Mini Map */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-gold relative overflow-hidden rounded-3xl p-5 sm:p-7 lg:col-span-6"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Mini Map Area Event
              </span>
              <span className="rounded-full border border-white/15 bg-dark-bg/80 px-3 py-1 text-xs font-medium text-snow-muted">
                SD Dian Harapan Daan Mogot
              </span>
            </div>

            {/* Architectural School Mini Map Canvas */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/30 bg-[#061813]">
              {/* Subtle Blueprint Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(245,197,66,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,197,66,0.25) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Campus Buildings / Zone Outlines SVG */}
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
                {/* Connecting Pathways */}
                <path
                  d="M 24 42 L 68 34 L 52 74 Z"
                  fill="none"
                  stroke="rgba(245,197,66,0.28)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />

                {/* Lapangan Dalam Zone Box */}
                <rect
                  x="8"
                  y="22"
                  width="34"
                  height="38"
                  rx="4"
                  fill="rgba(20, 83, 45, 0.35)"
                  stroke="rgba(245, 197, 66, 0.45)"
                  strokeWidth="0.8"
                />

                {/* Gym Zone Box */}
                <rect
                  x="50"
                  y="14"
                  width="38"
                  height="36"
                  rx="4"
                  fill="rgba(198, 40, 40, 0.22)"
                  stroke="rgba(198, 40, 40, 0.5)"
                  strokeWidth="0.8"
                />

                {/* TBA Zone Box */}
                <rect
                  x="30"
                  y="60"
                  width="44"
                  height="28"
                  rx="4"
                  fill="rgba(52, 211, 153, 0.14)"
                  stroke="rgba(52, 211, 153, 0.4)"
                  strokeWidth="0.8"
                  strokeDasharray="2 1.5"
                />
              </svg>

              {/* Interactive Map Pins */}
              {LOCATIONS_DATA.map((zone) => {
                const isActive = zone.id === activeZoneId;
                const style = ZONE_STYLE[zone.accent];
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    style={{
                      left: `${zone.mapPosition.x}%`,
                      top: `${zone.mapPosition.y}%`,
                    }}
                    aria-pressed={isActive}
                    aria-label={`Pilih lokasi ${zone.name}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer text-center"
                  >
                    <motion.div
                      animate={isActive ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                      transition={{ duration: 1.8, repeat: isActive ? Infinity : 0 }}
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-lg transition-transform group-hover:scale-110 ${style.pin}`}
                    >
                      {zone.id === 'tba' ? (
                        <HelpCircle className="h-5 w-5" />
                      ) : (
                        <MapPin className="h-5 w-5" />
                      )}
                    </motion.div>
                    <span
                      className={`mt-1.5 inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow ${
                        isActive
                          ? 'bg-snow-white text-dark-bg'
                          : 'bg-dark-bg/90 text-snow-white border border-white/20'
                      }`}
                    >
                      {zone.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* 3 Location Cards */}
          <div className="space-y-4 lg:col-span-6">
            {LOCATIONS_DATA.map((zone, index) => {
              const isActive = zone.id === activeZoneId;
              const style = ZONE_STYLE[zone.accent];
              return (
                <motion.div
                  key={zone.id}
                  initial={{ y: 14 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`glass-card cursor-pointer rounded-2xl p-5 transition-all duration-300 ${
                    isActive
                      ? style.activeCard
                      : 'hover:border-gold/40 hover:bg-pine-card/85'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.pill}`}
                      >
                        {zone.id === 'tba' ? (
                          <HelpCircle className="h-5 w-5" aria-hidden="true" />
                        ) : (
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-snow-white">
                          {zone.name}
                        </h3>
                        <p className="text-xs font-semibold text-gold">
                          {zone.status}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-snow-muted">{zone.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {zone.games.map((gameName, idx) => {
                      const targetId = zone.gameIds[idx];
                      return (
                        <button
                          key={gameName}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openGameById(targetId);
                          }}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-dark-bg/75 px-3.5 py-1.5 text-xs font-bold text-snow-white transition-colors hover:border-gold hover:text-gold"
                        >
                          <span>{gameName}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
