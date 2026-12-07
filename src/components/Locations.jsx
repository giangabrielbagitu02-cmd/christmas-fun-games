import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, MapPin, Navigation, Trophy } from 'lucide-react';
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
            All five Christmas Fun Games take place across two official school zones at SD Dian Harapan Daan Mogot: <span className="font-semibold text-gold">Lapangan Dalam</span> and <span className="font-semibold text-snow-white">Gym</span>.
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
                Event Area Mini Map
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

              {/* Campus Buildings / Two Official Zones SVG */}
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
                {/* Connecting Campus Walkway */}
                <path
                  d="M 28 50 L 72 50"
                  fill="none"
                  stroke="rgba(245,197,66,0.42)"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                />

                {/* Lapangan Dalam Zone Box */}
                <rect
                  x="7"
                  y="20"
                  width="40"
                  height="60"
                  rx="5"
                  fill="rgba(20, 83, 45, 0.38)"
                  stroke="rgba(245, 197, 66, 0.55)"
                  strokeWidth="0.9"
                />

                {/* Gym Zone Box */}
                <rect
                  x="53"
                  y="18"
                  width="40"
                  height="64"
                  rx="5"
                  fill="rgba(198, 40, 40, 0.24)"
                  stroke="rgba(198, 40, 40, 0.65)"
                  strokeWidth="0.9"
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
                    aria-label={`Select location ${zone.name}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer text-center"
                  >
                    <motion.div
                      animate={isActive ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                      transition={{ duration: 1.8, repeat: isActive ? Infinity : 0 }}
                      className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-lg transition-transform group-hover:scale-110 ${style.pin}`}
                    >
                      {zone.id === 'lapangan-dalam' ? (
                        <Compass className="h-5 w-5" />
                      ) : (
                        <Trophy className="h-5 w-5" />
                      )}
                    </motion.div>
                    <span
                      className={`mt-2 inline-block whitespace-nowrap rounded-full px-3 py-0.5 text-xs font-bold shadow ${
                        isActive
                          ? 'bg-snow-white text-dark-bg'
                          : 'bg-dark-bg/90 text-snow-white border border-white/20'
                      }`}
                    >
                      {zone.name}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] font-bold text-gold">
                      {zone.games.length} {zone.games.length === 1 ? 'Game' : 'Games'}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Two Official Location Cards */}
          <div className="space-y-5 lg:col-span-6">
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
                  className={`glass-card cursor-pointer rounded-2xl p-6 transition-all duration-300 ${
                    isActive
                      ? style.activeCard
                      : 'hover:border-gold/40 hover:bg-pine-card/85'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.pill}`}
                      >
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-snow-white sm:text-2xl">
                          {zone.name}
                        </h3>
                        <p className="text-xs font-semibold text-gold">
                          {zone.status} • {zone.games.length}{' '}
                          {zone.games.length === 1 ? 'Game' : 'Games'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-snow-muted">
                    {zone.description}
                  </p>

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
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-dark-bg/75 px-3.5 py-2 text-xs font-bold text-snow-white transition-colors hover:border-gold hover:text-gold"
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
