import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import {
  BackToTopButton,
  LoadingScreen,
  SnowfallLayer,
} from './components/Atmosphere';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GameCard from './components/GameCard';
import GameDetails from './components/GameDetails';
import RulesAndSchedule from './components/RulesAndSchedule';
import Locations from './components/Locations';
import Countdown from './components/Countdown';
import Footer from './components/Footer';
import { GAMES, MUSIC_CONFIG, NAV_LINKS } from './data/games';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [musicPlaying, setMusicPlaying] = useState(MUSIC_CONFIG.defaultEnabled);
  const audioRef = useRef(null);

  // Brief branded Christmas loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  // Track visible section for active Navbar highlight
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Set initial audio volume (45%) on mount without autoplaying
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = MUSIC_CONFIG.volume ?? 0.45;
  }, []);

  // Local music toggle handler (default OFF, synced with real audio state)
  const handleToggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }

    try {
      audio.volume = MUSIC_CONFIG.volume ?? 0.45;
      await audio.play();
      setMusicPlaying(true);
    } catch (error) {
      console.error('Background music playback failed:', error);
      setMusicPlaying(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-dvh bg-dark-bg text-snow-white">
        {/* Local replaceable Christmas background music */}
        <audio
          ref={audioRef}
          loop
          preload="metadata"
          onPlay={() => setMusicPlaying(true)}
          onPause={() => setMusicPlaying(false)}
          onError={(e) => {
            console.error('Audio element error:', e.currentTarget.error);
            setMusicPlaying(false);
          }}
        >
          <source src={MUSIC_CONFIG.src} type="audio/mpeg" />
          {MUSIC_CONFIG.mpegSrc && (
            <source src={MUSIC_CONFIG.mpegSrc} type="audio/mpeg" />
          )}
        </audio>

        {/* Loading Overlay */}
        <LoadingScreen isVisible={loading} />

        {/* Continuous Snowfall & Stars */}
        <SnowfallLayer />

        {/* Sticky Transparent-to-Solid Navigation */}
        <Navbar
          activeSection={activeSection}
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <main>
          {/* Hero Wonderland Section */}
          <Hero />

          {/* 5 Interactive Christmas Fun Games Section */}
          <section id="games" className="relative z-20 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto max-w-3xl text-center"
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-pine-card/80 px-4 py-1 text-xs font-bold tracking-wider text-gold uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>5 Official Christmas Games</span>
                </div>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-snow-white sm:text-4xl lg:text-5xl">
                  Explore The Five Games
                </h2>
                <p className="mt-3 text-base text-snow-muted sm:text-lg">
                  Click any game card or{' '}
                  <span className="font-semibold text-gold">VIEW DETAILS</span>{' '}
                  to inspect official PIC assignments, participants, equipment, rules, and interactive simulations.
                </p>
              </motion.div>

              {/* 5-Game Balanced Responsive Grid */}
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
                {GAMES.map((game, index) => {
                  const spanClass =
                    index < 3
                      ? 'lg:col-span-2'
                      : index === 3
                      ? 'lg:col-span-3'
                      : 'md:col-span-2 lg:col-span-3';
                  return (
                    <div key={game.id} className={spanClass}>
                      <GameCard
                        game={game}
                        index={index}
                        onSelect={setSelectedGame}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Rules Hub, Animated Scoreboard Criteria & Official Class Schedules */}
          <RulesAndSchedule onSelectGame={setSelectedGame} />

          {/* Campus Locations & Interactive Mini Map */}
          <Locations onSelectGame={setSelectedGame} />

          {/* Real-time Christmas Celebration Countdown */}
          <Countdown />
        </main>

        {/* Footer & Back to Top Button */}
        <Footer />
        <BackToTopButton />

        {/* Animated Game Details Modal */}
        <GameDetails
          game={selectedGame}
          games={GAMES}
          onClose={() => setSelectedGame(null)}
          onSelectGame={setSelectedGame}
        />
      </div>
    </MotionConfig>
  );
}
