'use client';
// Hi mom I'm Famous!
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Navigation, type SectionName } from './components/Navigation';
import { Hero3DCard } from './components/Hero3DCard';
import { BackgroundCards } from './components/BackgroundCards';
import { AboutOverlay } from './components/AboutOverlay';
import { WorkSection } from './components/WorkSection';
import { ContactSection } from './components/ContactSection';
import ProjectContent from './components/ProjectContent';
import { SecretPortal } from './components/SecretPortal';

const links = [
  { name: 'GitHub', href: 'https://github.com/tarunls' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/tarunls' },
];

export default function App() {
  const [shuffleCount, setShuffleCount] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionName>('home');
  const [isSecretOpen, setIsSecretOpen] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const goHome = () => setActiveSection('home');

  useEffect(() => {
    const saved = localStorage.getItem('isReducedMotion');
    setIsReducedMotion(saved ? saved === 'true' : window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const toggleReducedMotion = () => {
    localStorage.setItem('isReducedMotion', String(!isReducedMotion));
    setIsReducedMotion(!isReducedMotion);
  };

  const handleShuffle = useCallback(() => {
    if (isShuffling) return;
    setIsShuffling(true);
    setTimeout(() => {
      setShuffleCount((count) => count + 1);
      setIsShuffling(false);
    }, 300);
  }, [isShuffling]);

  const ink = isFlipped ? 'text-black' : 'text-white';

  return (
    <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
      <main className={`relative min-h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${isFlipped ? 'bg-[#efefef]' : 'bg-black'} ${ink}`}>
        <BackgroundCards
          shuffleCount={shuffleCount}
          isShuffling={isShuffling}
          isFlipped={isFlipped}
          isReducedMotion={isReducedMotion || activeSection !== 'home'}
        />

        <AboutOverlay isOpen={activeSection === 'about'} onClose={goHome} isFlipped={isFlipped} />
        <SecretPortal isOpen={isSecretOpen} onClose={() => setIsSecretOpen(false)} />

        <Navigation
          onShuffle={handleShuffle}
          isFlipped={isFlipped}
          activeSection={activeSection}
          onNavigate={setActiveSection}
          onSecretTrigger={() => setIsSecretOpen(true)}
        />

        {activeSection === 'home' && <button
          type="button"
          onClick={toggleReducedMotion}
          className="fixed left-4 top-[max(1rem,env(safe-area-inset-top))] z-50 min-h-11 cursor-pointer px-2 text-sm underline-offset-4 hover:underline lg:bottom-8 lg:left-10 lg:top-auto"
        >
          {isReducedMotion ? 'Turn motion on' : 'Turn motion off'}
        </button>}

        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div
              key="home"
              className="home-layout relative flex min-h-[100dvh] flex-col items-center justify-center gap-7 px-6 pb-24 pt-16 lg:grid lg:grid-cols-[1.35fr_1fr] lg:gap-0 lg:px-12 lg:py-0"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <div className="w-full text-center lg:text-left">
                <h1 className="home-name font-bold leading-[0.95] tracking-[-0.03em]" style={{ fontFamily: 'var(--font-cinzel), serif' }}>
                  Tarun <br /> Sankar
                </h1>
                <p className="mx-auto mt-5 max-w-[34rem] text-[17px] leading-relaxed lg:mx-0 lg:mt-7 lg:text-xl">
                  Computer engineering at UT Dallas. I build tools for network engineers, and real-time
                  software for satellite-signal receivers in 11 countries.
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-7 lg:mt-5 lg:justify-start">
                  <a href="/Tarun-Sankar-Resume.pdf" className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4">Resume (PDF)</a>
                  {links.map(({ name, href }) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{name}</a>
                  ))}
                </div>
              </div>

              <div className="home-card-frame relative z-20 aspect-[9/14] w-[clamp(7rem,calc(65svh_-_18rem),13rem)] lg:w-72 lg:justify-self-center">
                <Hero3DCard
                  imageUrl="/cover.jpg"
                  backImageUrl="/anticover.jpeg"
                  isFlipped={isFlipped}
                  onFlip={() => setIsFlipped((flipped) => !flipped)}
                  isReducedMotion={isReducedMotion}
                />
              </div>
            </motion.div>
          )}
          {activeSection === 'project' && <ProjectContent key="projects" isFlipped={isFlipped} isReducedMotion={isReducedMotion} />}
          {activeSection === 'work' && <WorkSection key="work" onGoHome={goHome} isFlipped={isFlipped} isReducedMotion={isReducedMotion} />}
          {activeSection === 'contact' && <ContactSection key="contact" onClose={goHome} isFlipped={isFlipped} />}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
