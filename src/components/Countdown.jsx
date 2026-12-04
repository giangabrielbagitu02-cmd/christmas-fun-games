import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import { EVENT_INFO } from '../data/games';

function getTimeRemaining() {
  const [year, month, day, hour, minute, second] = EVENT_INFO.targetDateArgs;
  const targetTime = new Date(year, month, day, hour, minute, second).getTime();
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    return {
      isComplete: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    isComplete: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="relative z-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 16 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card-gold relative overflow-hidden rounded-3xl px-5 py-10 text-center sm:px-10 sm:py-14"
        >
          {/* Ambient Top Gold Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
          />

          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-dark-bg/80 px-4 py-1.5 text-xs font-bold tracking-wider text-gold">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{EVENT_INFO.dateLabel}</span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl lg:text-5xl">
              Christmas Celebration Countdown
            </h2>

            {timeLeft.isComplete ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mt-8 rounded-2xl border border-gold/50 bg-gradient-to-r from-christmas-red/85 via-forest-green/85 to-christmas-red/85 px-6 py-8 shadow-gold-glow"
              >
                <div className="mb-3 flex justify-center gap-2 text-gold">
                  <Sparkles className="h-6 w-6 star-sparkle" aria-hidden="true" />
                  <Sparkles className="h-6 w-6 star-sparkle" aria-hidden="true" />
                  <Sparkles className="h-6 w-6 star-sparkle" aria-hidden="true" />
                </div>
                <p className="font-display text-2xl font-extrabold tracking-wide text-snow-white sm:text-4xl">
                  {EVENT_INFO.afterCountdownMessage}
                </p>
              </motion.div>
            ) : (
              <div
                className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5"
                aria-live="off"
              >
                {units.map((unit, idx) => (
                  <motion.div
                    key={unit.label}
                    initial={{ y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="rounded-2xl border border-gold/30 bg-dark-bg/85 px-4 py-5 shadow-inner sm:py-6"
                  >
                    <motion.span
                      key={unit.value}
                      initial={{ opacity: 0.75, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="block font-mono text-4xl font-bold tabular-nums text-gold sm:text-5xl"
                    >
                      {String(unit.value).padStart(2, '0')}
                    </motion.span>
                    <span className="mt-2 block text-xs font-bold uppercase tracking-[0.2em] text-snow-muted">
                      {unit.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}

            <p className="mt-7 text-sm text-snow-muted">
              Hitung mundur berjalan secara real-time mengikuti waktu perangkat Anda menuju hari acara.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
