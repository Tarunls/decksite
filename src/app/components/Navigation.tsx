'use client';

import { useEffect, useState } from 'react';

export type SectionName = 'home' | 'work' | 'project' | 'about' | 'contact';

interface NavigationProps {
  onShuffle?: () => void;
  isFlipped?: boolean;
  onNavigate?: (section: SectionName) => void;
  activeSection?: SectionName;
  onSecretTrigger: () => void;
}

const sections: { name: string; suit: string; section: SectionName }[] = [
  { name: 'Work', suit: '♠', section: 'work' },
  { name: 'Projects', suit: '♣', section: 'project' },
  { name: 'About', suit: '♥', section: 'about' },
  { name: 'Contact', suit: '♦', section: 'contact' },
];

export function Navigation({ onShuffle, isFlipped = false, onNavigate, activeSection, onSecretTrigger }: NavigationProps) {
  const [logoClicks, setLogoClicks] = useState(0);

  useEffect(() => {
    if (logoClicks === 0) return;
    const timer = setTimeout(() => setLogoClicks(0), 1000);
    return () => clearTimeout(timer);
  }, [logoClicks]);

  // Five quick clicks on the initials opens the friends page.
  const handleLogoClick = () => {
    if (activeSection !== 'home') onNavigate?.('home');
    if (logoClicks === 4) {
      onSecretTrigger();
      setLogoClicks(0);
    } else {
      setLogoClicks(logoClicks + 1);
    }
  };

  const ink = isFlipped ? 'text-black' : 'text-white';
  const red = isFlipped ? 'text-red-700' : 'text-red-500';
  const isHidden = activeSection === 'about' || activeSection === 'contact';

  return (
    <div className={isHidden ? 'invisible' : undefined}>
      <header className={`pointer-events-none fixed inset-x-0 top-0 z-50 hidden items-center justify-between px-12 py-8 lg:flex ${ink}`}>
        <button type="button" aria-label="Home" onClick={handleLogoClick} className="pointer-events-auto min-h-11 cursor-pointer font-serif text-2xl font-semibold">
          TS
        </button>
        <nav aria-label="Main navigation" className="pointer-events-auto flex gap-9">
          {sections.map(({ name, suit, section }) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate?.(section)}
                className={`flex min-h-11 cursor-pointer items-center gap-2 text-base ${isActive ? 'font-semibold' : ''}`}
              >
                <span aria-hidden="true" className={['♥', '♦'].includes(suit) ? red : undefined}>{suit}</span>
                <span className={`underline-offset-8 hover:underline ${isActive ? 'underline decoration-2' : ''}`}>{name}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {activeSection === 'home' && <button
        type="button"
        onClick={onShuffle}
        className={`fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-50 min-h-11 cursor-pointer px-2 text-sm underline-offset-4 hover:underline lg:bottom-8 lg:right-12 lg:top-auto ${ink}`}
      >
        Shuffle
      </button>}

      <nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t pb-[env(safe-area-inset-bottom)] lg:hidden ${isFlipped ? 'border-black/20 bg-white text-black' : 'border-white/20 bg-black text-white'}`}
      >
        {[{ name: 'Home', suit: 'TS', section: 'home' as SectionName }, ...sections].map(({ name, suit, section }) => {
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate?.(section)}
              className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] ${isActive ? 'font-semibold' : 'opacity-75'}`}
            >
              <span aria-hidden="true" className={`font-serif text-base leading-5 ${['♥', '♦'].includes(suit) ? red : ''}`}>{suit}</span>
              {name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
