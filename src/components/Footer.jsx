import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import { EVENT_INFO, NAV_LINKS } from '../data/games';

const FOOTER_STARS = [
  { id: 'fs1', left: '10%', top: '18%', delay: '0s' },
  { id: 'fs2', left: '22%', top: '72%', delay: '0.7s' },
  { id: 'fs3', left: '78%', top: '24%', delay: '1.3s' },
  { id: 'fs4', left: '88%', top: '68%', delay: '0.4s' },
  { id: 'fs5', left: '50%', top: '12%', delay: '1.8s' },
];

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative z-20 mt-10 overflow-hidden border-t border-gold/25 bg-[#04120e] py-14 sm:py-16">
      {/* Animated Footer Stars & Gentle Snow Shimmer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {FOOTER_STARS.map((star) => (
          <span
            key={star.id}
            style={{ left: star.left, top: star.top, animationDelay: star.delay }}
            className="star-sparkle absolute text-gold/55"
          >
            <Star className="h-4 w-4 fill-gold/30" />
          </span>
        ))}
        <div className="absolute -bottom-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full bg-forest-green/35 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center"
        >
          <div className="mb-4 flex items-center gap-2 text-gold">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span className="h-px w-10 bg-gold/40" />
            <div className="h-12 w-12 overflow-hidden rounded-full border border-gold/50 bg-dark-bg">
              <img
                src="/images/christmas-crest.jpg"
                alt="Crest Christmas Celebration SD Dian Harapan Daan Mogot"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="h-px w-10 bg-gold/40" />
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-wide text-snow-white sm:text-4xl">
            {EVENT_INFO.footerHeadline}
          </h2>
          <p className="mt-2 font-display text-lg font-semibold text-gold">
            &ldquo;{EVENT_INFO.footerTagline}&rdquo;
          </p>

          <p className="mt-5 text-sm font-bold tracking-[0.18em] text-snow-white uppercase">
            {EVENT_INFO.school}
          </p>
          <p className="mt-1 text-sm text-snow-muted">{EVENT_INFO.yearBadge}</p>

          {/* Quick Links */}
          <nav
            aria-label="Navigasi footer"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollTo(e, link.id)}
                className="cursor-pointer text-xs font-semibold tracking-wider text-snow-muted transition-colors hover:text-gold uppercase"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
