import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Compass,
  Gift,
  ScrollText,
  Sparkles,
  Users,
} from 'lucide-react';
import { EVENT_INFO } from '../data/games';

export default function Hero() {
  const [giftOpened, setGiftOpened] = useState(false);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Ambient Festive Spotlight Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-forest-green/35 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[22%] h-72 w-72 rounded-full bg-gold/15 blur-[110px]"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Event Thesis & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-center lg:col-span-6 lg:text-left"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-pine-card/85 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-gold shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{EVENT_INFO.school}</span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-snow-white sm:text-5xl lg:text-6xl xl:text-[4.15rem]">
            {EVENT_INFO.title}
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-gold sm:text-2xl">
            &ldquo;{EVENT_INFO.subtitle}&rdquo;
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-snow-muted sm:text-lg lg:mx-0">
            {EVENT_INFO.description}
          </p>

          {/* Primary & Secondary Smooth-Scroll Actions */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <motion.button
              type="button"
              id="explore-games-cta"
              onClick={() => scrollToSection('games')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-christmas-red px-7 py-3.5 text-sm font-bold tracking-wide text-snow-white shadow-red-glow transition-colors hover:bg-[#d32f2f] sm:w-auto"
            >
              <Compass className="h-5 w-5" aria-hidden="true" />
              <span>EXPLORE THE GAMES</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollToSection('rules')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-gold/50 bg-pine-card/75 px-7 py-3.5 text-sm font-bold tracking-wide text-gold backdrop-blur-md transition-colors hover:bg-gold/15 sm:w-auto"
            >
              <ScrollText className="h-5 w-5" aria-hidden="true" />
              <span>VIEW GAME RULES</span>
            </motion.button>
          </div>

          {/* Concise Event Metadata Row */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-snow-muted lg:justify-start">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className="font-medium text-snow-white">{EVENT_INFO.dateLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>5 Official Games • Grades 1–6</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 3D Christmas Wonderland Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
          className="relative mx-auto w-full max-w-[540px] lg:col-span-6"
        >
          {/* Radiant Backlit Halo behind Christmas Tree */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-forest-green/45 via-gold/20 to-christmas-red/25 blur-3xl"
          />

          {/* Main 3D Christmas Tree, Snowman & Gift Scene */}
          <div className="relative overflow-hidden rounded-3xl border border-gold/25 bg-dark-bg/70 p-2 shadow-card-3d backdrop-blur-sm">
            <div className="relative overflow-hidden rounded-2xl bg-dark-bg">
              <img
                src="/images/hero-wonderland.jpg"
                alt="Pohon Natal bercahaya, boneka salju 3D, dan kotak hadiah Christmas Wonderland"
                className="aspect-square w-full object-cover"
              />
              {/* Soft edge vignette to seamlessly merge with dark emerald theme */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-bg/85 via-transparent to-dark-bg/25"
              />

              {/* Animated Glowing Tree Star Aura */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.95, 1.15, 0.95] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-[11%] h-16 w-16 -translate-x-1/2 rounded-full bg-gold/45 blur-xl"
              />

              {/* Floating 3D Bauble Ornament Accent (Top Left) */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [-5, 6, -5] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-5 top-6 flex flex-col items-center"
              >
                <span className="h-5 w-[1.5px] bg-gold/60" />
                <span className="h-7 w-7 rounded-full border border-white/30 bg-gradient-to-br from-[#ef5350] via-christmas-red to-[#7f0000] shadow-red-glow" />
              </motion.div>

              {/* Floating Gold Ornament Accent (Top Right) */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [5, -6, 5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute right-6 top-8 flex flex-col items-center"
              >
                <span className="h-6 w-[1.5px] bg-gold/60" />
                <span className="h-6 w-6 rounded-full border border-white/40 bg-gradient-to-br from-[#ffe082] via-gold to-[#b28704] shadow-gold-glow" />
              </motion.div>
            </div>

            {/* Interactive Animated Gift Box Cheer Bar */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-pine-card/85 px-4 py-3">
              <div className="flex items-center gap-3">
                <motion.button
                  type="button"
                  onClick={() => setGiftOpened((prev) => !prev)}
                  whileHover={{ scale: 1.1, rotate: [-4, 4, 0] }}
                  whileTap={{ scale: 0.92 }}
                  animate={
                    giftOpened
                      ? { scale: [1, 1.15, 1] }
                      : { y: [0, -3, 0] }
                  }
                  transition={
                    giftOpened
                      ? { duration: 0.35 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  aria-label="Buka animasi kotak hadiah Natal"
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-christmas-red text-gold shadow-red-glow"
                >
                  <Gift className="h-5 w-5" />
                </motion.button>
                <div className="text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-gold">
                    {EVENT_INFO.yearBadge}
                  </p>
                  <p className="text-sm font-medium text-snow-white">
                    {giftOpened
                      ? 'Merry Christmas! Ayo seru-seruan di 5 pos permainan!'
                      : 'Klik kotak hadiah untuk kejutan Natal'}
                  </p>
                </div>
              </div>

              <AnimatePresence>
                {giftOpened && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-gold border border-gold/40"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Joy &amp; Love!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
