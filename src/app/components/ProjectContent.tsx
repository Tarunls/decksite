'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useIsPresent, type PanInfo } from 'motion/react';
import { projects, type Project } from '../../lib/constants';
import { ImageWithFallback } from './ImageWithFallback';
import { AccessibleDialog } from './AccessibleDialog';

interface Position {
  x: number;
  y: number;
  rotate: number;
}

interface ProjectContentProps {
  isFlipped?: boolean;
  isReducedMotion?: boolean;
}

const POSITION_STORAGE_KEY = 'decksite-project-positions-v2';
const DEALT_STORAGE_KEY = 'decksite-projects-dealt-v2';
const SEED_STORAGE_KEY = 'decksite-project-seed-v2';

function positionStorageKey(width: number) {
  return `${POSITION_STORAGE_KEY}-${width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop'}`;
}

function cardWidthFor(width: number) {
  if (width < 640) return Math.min(158, (width - 48) / 2);
  if (width < 1024) return 210;
  return Math.min(270, (width - 170) / 4);
}

function canvasMetrics(width: number, height: number) {
  const compact = width < 1024;
  const rows = Math.ceil(projects.length / (compact ? 2 : 4));
  const top = compact ? 84 : 156;
  const bottom = compact ? 112 : 88;
  const gap = compact ? 24 : 34;
  const stageHeight = Math.max(height - top - bottom, rows * cardWidthFor(width) * 1.4 + (rows - 1) * gap + 32);
  return { top, bottom, stageHeight, height: top + stageHeight + bottom };
}

function seededNoise(seed: number, index: number, salt: number) {
  const value = Math.sin(seed * 91.7 + index * 37.1 + salt * 17.3) * 10000;
  return value - Math.floor(value);
}

function buildPositions(count: number, width: number, isMobile: boolean, seed: number): Position[] {
  const columns = isMobile ? 2 : 4;
  const cardWidth = cardWidthFor(width);
  const horizontalStep = cardWidth + (isMobile ? 20 : 34);
  const verticalStep = cardWidth * 1.4 + 24;
  const rows = Math.ceil(count / columns);

  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    const itemsInRow = Math.min(columns, count - row * columns);
    const rowCenter = (itemsInRow - 1) / 2;
    const xJitter = (seededNoise(seed, index, 1) - 0.5) * (isMobile ? 10 : 28);
    const yJitter = (seededNoise(seed, index, 2) - 0.5) * (isMobile ? 10 : 22);
    const rotate = (seededNoise(seed, index, 3) - 0.5) * (isMobile ? 3 : 6);

    return {
      x: (column - rowCenter) * horizontalStep + xJitter,
      y: (row - (rows - 1) / 2) * verticalStep + yJitter,
      rotate,
    };
  });
}

function clampPositions(positions: Position[], width: number, height: number, isMobile: boolean) {
  const cardWidth = cardWidthFor(width);
  const cardHeight = cardWidth * 1.4;
  const maxX = Math.max(0, width / 2 - cardWidth / 2 - 16);
  const maxY = Math.max(0, height / 2 - cardHeight / 2 - 16);

  return positions.map((position) => ({
    ...position,
    x: Math.max(-maxX, Math.min(maxX, position.x)),
    y: Math.max(-maxY, Math.min(maxY, position.y)),
  }));
}

function restorePositions(width: number, height: number, isMobile: boolean, seed: number) {
  const defaults = buildPositions(projects.length, width, isMobile, seed);
  let restored = defaults;
  try {
    // Keep saved phone/desktop positions; tablets get their own two-column layout.
    const stored = sessionStorage.getItem(positionStorageKey(width))
      ?? (isMobile ? null : sessionStorage.getItem(POSITION_STORAGE_KEY));
    const saved = JSON.parse(stored ?? 'null');
    if (Array.isArray(saved) && saved.length === projects.length) {
      restored = saved.map((position, index) => ({
        x: Number.isFinite(position?.x) ? position.x : defaults[index].x,
        y: Number.isFinite(position?.y) ? position.y : defaults[index].y,
        rotate: Number.isFinite(position?.rotate) ? position.rotate : defaults[index].rotate,
      }));
    }
  } catch {
    restored = defaults;
  }
  return clampPositions(restored, width, canvasMetrics(width, height).stageHeight, isMobile);
}

function ProjectCard({ project, index, position, originY, cardWidth, isFlipped, isReducedMotion, hasDealt, containerRef, onSelect, onUpdatePosition }: {
  project: Project;
  index: number;
  position: Position;
  originY: number;
  cardWidth: number;
  isFlipped: boolean;
  isReducedMotion: boolean;
  hasDealt: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onSelect: () => void;
  onUpdatePosition: (index: number, x: number, y: number) => void;
}) {
  const isDragging = useRef(false);
  const cardBg = isFlipped ? 'bg-white' : 'bg-black';
  const text = isFlipped ? 'text-black' : 'text-white';
  const muted = isFlipped ? 'text-black/70' : 'text-white/75';
  const border = isFlipped ? 'border-black/25' : 'border-white/30';
  const suitColor = ['♥', '♦'].includes(project.suit) ? (isFlipped ? 'text-red-700' : 'text-red-500') : text;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
    <motion.button
      type="button"
      aria-label={`Open ${project.title} project details`}
      className="pointer-events-auto relative aspect-[5/7] cursor-pointer rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      drag={!isReducedMotion}
      dragConstraints={containerRef}
      dragElastic={0.08}
      dragMomentum={false}
      onDragStart={() => { isDragging.current = true; }}
      onDragEnd={(_, info: PanInfo) => {
        onUpdatePosition(index, position.x + info.offset.x, position.y + info.offset.y);
        window.setTimeout(() => { isDragging.current = false; }, 120);
      }}
      initial={hasDealt || isReducedMotion ? false : { x: 0, y: originY, rotate: 18, scale: 0.76, opacity: 0 }}
      animate={{ x: position.x, y: position.y, rotate: position.rotate, scale: 1, opacity: 1 }}
      transition={hasDealt || isReducedMotion
        ? { duration: 0.16 }
        : { type: 'spring', damping: 20, stiffness: 105, mass: 0.82, delay: index * 0.18 }}
      whileHover={isReducedMotion ? undefined : { scale: 1.025 }}
      whileDrag={isReducedMotion ? undefined : { scale: 1.045, cursor: 'grabbing' }}
      style={{ width: cardWidth, zIndex: index + 2, willChange: 'transform' }}
      onClick={(event) => {
        if (isDragging.current) {
          event.preventDefault();
          return;
        }
        onSelect();
      }}
    >
      <article className={`relative h-full overflow-hidden rounded-xl border shadow-lg ${cardBg} ${border}`}>
        <div className="relative h-1/2 overflow-hidden border-b border-current/10 bg-black">
          <ImageWithFallback
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover object-top"
            sizes="(max-width: 640px) 158px, (max-width: 1024px) 210px, 236px"
            priority={index < 3}
          />
        </div>
        <div className="flex h-1/2 flex-col justify-between p-3 sm:p-5">
          <div>
            <h2 className={`font-serif text-lg font-semibold leading-tight sm:text-2xl ${text}`}>
              <span aria-hidden="true" className={suitColor}>{project.suit} </span>{project.title}
            </h2>
            <p className={`mt-1.5 text-[13px] leading-snug sm:mt-2 sm:text-[15px] ${muted}`}>{project.tagline}</p>
          </div>
          <p className={`hidden text-sm sm:block ${muted}`}>{project.period}</p>
        </div>
      </article>
    </motion.button>
    </div>
  );
}

function ProjectDetails({ project, isFlipped, onClose }: { project: Project; isFlipped: boolean; onClose: () => void }) {
  const surface = isFlipped ? 'bg-white text-black border-black/20' : 'bg-black text-white border-white/25 [color-scheme:dark]';
  const soft = isFlipped ? 'text-black/75' : 'text-white/80';
  const line = isFlipped ? 'border-black/20' : 'border-white/25';

  return (
    <AccessibleDialog label={`${project.title} project details`} onClose={onClose}>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
        <motion.div className="absolute inset-0 bg-black/85" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
        <motion.article
          className={`relative max-h-[calc(100dvh-2rem)] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-xl border ${surface}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          <ImageWithFallback src={project.image} alt={project.imageAlt} className={`max-h-[42vh] w-full border-b object-cover object-top ${line}`} />
          <div className="px-6 pb-10 pt-6 sm:px-12">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{project.title}</h2>
              <button type="button" onClick={onClose} className="-mr-2 min-h-11 shrink-0 cursor-pointer px-2 text-sm underline underline-offset-4">Close</button>
            </div>
            <p className={`mt-1 text-base ${soft}`}>{project.period}</p>
            <div className={`mt-5 space-y-4 text-[17px] leading-relaxed ${soft}`}>
              {project.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-8">
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4">{project.linkLabel}</a>
              {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">Source on GitHub</a>}
            </div>
            <p className={`mt-5 border-t pt-5 text-[15px] ${line} ${soft}`}>Built with {project.builtWith}.</p>
          </div>
        </motion.article>
      </div>
    </AccessibleDialog>
  );
}

export default function ProjectContent({ isFlipped = false, isReducedMotion = false }: ProjectContentProps) {
  const isPresent = useIsPresent();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [layout, setLayout] = useState({ width: 1280, height: 720, mobile: false });
  const [positions, setPositions] = useState<Position[]>(projects.map(() => ({ x: 0, y: 0, rotate: 0 })));
  const [hasDealt, setHasDealt] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Let the exit finish against stable targets if the device rotates mid-transition.
    if (!isPresent) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mobile = width < 1024;
    const storedSeed = sessionStorage.getItem(SEED_STORAGE_KEY);
    const seed = storedSeed ? Number(storedSeed) : Math.random() * 1000;
    if (!storedSeed) sessionStorage.setItem(SEED_STORAGE_KEY, String(seed));

    const nextPositions = restorePositions(width, height, mobile, seed);
    const alreadyDealt = sessionStorage.getItem(DEALT_STORAGE_KEY) === 'true';
    setLayout({ width, height, mobile });
    setPositions(nextPositions);
    setHasDealt(alreadyDealt);
    setIsReady(true);
    sessionStorage.setItem(positionStorageKey(width), JSON.stringify(nextPositions));

    let currentWidth = width;
    const updateLayout = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const nextMobile = nextWidth < 1024;
      const changedBreakpoint = positionStorageKey(nextWidth) !== positionStorageKey(currentWidth);
      const scale = cardWidthFor(nextWidth) / cardWidthFor(currentWidth);
      currentWidth = nextWidth;
      setLayout({ width: nextWidth, height: nextHeight, mobile: nextMobile });
      setPositions((current) => {
        const clamped = changedBreakpoint
          ? restorePositions(nextWidth, nextHeight, nextMobile, seed)
          : clampPositions(current.map((position) => ({ ...position, x: position.x * scale, y: position.y * scale })), nextWidth, canvasMetrics(nextWidth, nextHeight).stageHeight, nextMobile);
        sessionStorage.setItem(positionStorageKey(nextWidth), JSON.stringify(clamped));
        return clamped;
      });
    };
    window.addEventListener('resize', updateLayout);

    const dealTimer = alreadyDealt ? undefined : window.setTimeout(() => {
      setHasDealt(true);
      sessionStorage.setItem(DEALT_STORAGE_KEY, 'true');
    }, projects.length * 180 + 650);

    return () => {
      window.removeEventListener('resize', updateLayout);
      if (dealTimer !== undefined) window.clearTimeout(dealTimer);
    };
  }, [isPresent]);

  const updatePosition = (index: number, x: number, y: number) => {
    setPositions((current) => {
      const next = [...current];
      next[index] = { ...next[index], x, y };
      const clamped = clampPositions(next, layout.width, canvasMetrics(layout.width, layout.height).stageHeight, layout.mobile);
      sessionStorage.setItem(positionStorageKey(layout.width), JSON.stringify(clamped));
      return clamped;
    });
  };

  const canvas = canvasMetrics(layout.width, layout.height);
  const originY = canvas.stageHeight / 2;
  const backdrop = isFlipped ? 'rgba(255,255,255,0.94)' : 'rgba(4,4,4,0.94)';

  return (
    <motion.section aria-label="Projects" className={`fixed inset-0 overflow-y-auto overflow-x-hidden ${selectedProject ? 'z-[60]' : 'z-30'}`} initial={{ opacity: 0 }} animate={{ opacity: 1, backgroundColor: backdrop }} exit={{ opacity: 0 }} transition={{ duration: 0.24 }}>

      <div className="relative w-full" style={{ height: canvas.height, paddingTop: canvas.top, paddingBottom: canvas.bottom }}>
      <div ref={containerRef} className="relative w-full" style={{ height: canvas.stageHeight }}>
        {isReady && projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            position={positions[index]}
            originY={originY}
            cardWidth={cardWidthFor(layout.width)}
            isFlipped={isFlipped}
            isReducedMotion={isReducedMotion}
            hasDealt={hasDealt}
            containerRef={containerRef}
            onUpdatePosition={updatePosition}
            onSelect={() => setSelectedProject(project)}
          />
        ))}
      </div>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectDetails project={selectedProject} isFlipped={isFlipped} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </motion.section>
  );
}
