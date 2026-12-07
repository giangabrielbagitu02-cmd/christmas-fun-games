import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Music, VolumeX, X } from 'lucide-react';
import { EVENT_INFO, NAV_LINKS } from '../data/games';
import { ChristmasLights } from './Atmosphere';

export default function Navbar({
  activeSection,
  musicPlaying,
  onToggleMusic,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-bg/95 border-b border-gold/20 shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-dark-bg/85 via-dark-bg/40 to-transparent'
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand Emblem */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-pine-card shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/christmas-crest.jpg"
              alt="Crest Christmas Fun Games"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-snow-white sm:text-base">
              {EVENT_INFO.title}
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-gold/90">
              SD DIAN HARAPAN DAAN MOGOT
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-gold'
                    : 'text-snow-white/90 hover:bg-white/10 hover:text-snow-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-gold/40 bg-forest-green/60"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Music Toggle & Mobile Menu Button */}
        <div className="relative z-10 flex items-center gap-2.5">
          <button
            type="button"
            id="music-toggle-btn"
            onClick={onToggleMusic}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? 'Matikan musik Natal' : 'Putar musik Natal'}
            className={`pointer-events-auto flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              musicPlaying
                ? 'border-gold bg-gold/20 text-gold shadow-gold-glow'
                : 'border-white/20 bg-pine-card/75 text-snow-white/90 hover:border-gold/50 hover:text-gold'
            }`}
          >
            {musicPlaying ? (
              <Music className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {musicPlaying ? 'Music: ON' : 'Music: OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-pine-card/80 text-snow-white transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-gold/20 bg-dark-bg/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border border-gold/40 bg-forest-green/60 text-gold'
                        : 'text-snow-white/90 hover:bg-white/10'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Festive Twinkling Garland Lights Hanging Below Navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-full">
        <ChristmasLights />
      </div>
    </header>
  );
}
