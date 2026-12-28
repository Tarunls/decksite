'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { useCursorMotion } from '../../lib/useCursorMotion';
import { AccessibleDialog } from './AccessibleDialog';

interface WorkItem {
  id: number;
  rank: string;
  company: string;
  shortName: string;
  role: string;
  period: string;
  blurb: string;
  description: string[];
  builtWith: string;
  publication?: { title: string; citation: string; href: string };
}

const workItems: WorkItem[] = [
  {
    id: 2,
    rank: 'A',
    company: 'The University of Texas at Dallas',
    shortName: 'UT Dallas',
    role: 'Undergraduate researcher',
    period: 'August 2024 to present',
    blurb: 'Real-time C running on 35 receivers in 11 countries.',
    description: [
      'ScintPi is a low-cost receiver that watches GPS and other satellite signals flicker as they pass through the ionosphere. I added the real-time part of its C firmware, which computes a scintillation index every minute from 20 Hz data, on the Pi, without interrupting logging.',
      'Processing onboard cut what each station sends from about 1.3 GB a day to 3.2 MB. I also built the Azure storage and the dashboard, which refreshes every five minutes.',
      'It now runs on 35 active stations in 11 countries, including the Jicamarca Radio Observatory in Peru. The lab also uses scintkit, a Python library I wrote, every day to see which stations are sending data.',
    ],
    builtWith: 'C, POSIX threads, Raspberry Pi, Azure Blob Storage, Dash',
    publication: {
      title: 'Onboard processing and real-time monitoring of equatorial ionospheric scintillation and TEC using ScintPi',
      citation: 'First author. Earth, Planets and Space 78, article 262, November 2026.',
      href: 'https://doi.org/10.1186/s40623-026-02585-7',
    },
  },
  {
    id: 1,
    rank: 'K',
    company: 'NorthMark Compute & Cloud',
    shortName: 'NorthMark',
    role: 'Software engineering intern, network automation',
    period: 'June to August 2026',
    blurb: 'Monitoring and a diagnostic agent for the network team.',
    description: [
      'More than ten network engineers were finding problems by reading logs or hearing about an outage. I built a Python and OpenObserve alerting service that told them first. It caught over 200 device provisioning errors in five weeks.',
      'It also showed Infrahub, their network inventory system, running short on memory, and the team gave its VM more RAM.',
      'I wrote a tool that compares Infrahub against a known-good snapshot and posts the differences to Slack, and a tool-calling agent that pulls from Jira, Slack, Infrahub, and provisioning when someone is chasing a fault.',
    ],
    builtWith: 'Python, OpenObserve, Infrahub, Slack and Jira APIs, Harness, Argo',
  },
  {
    id: 3,
    rank: 'Q',
    company: 'Enky',
    shortName: 'Enky',
    role: 'Full-stack developer',
    period: 'December 2024 to May 2025',
    blurb: 'A marketplace where artists pay for song placements.',
    description: [
      'Enky connected more than 20 emerging artists with influencers who would feature their songs. I built and launched features across the React and Next.js app.',
      'That included sign-in and the Stripe payments: influencers set their own rates, and artists paid through the platform.',
    ],
    builtWith: 'React, Next.js, Stripe',
  },
  {
    id: 4,
    rank: 'J',
    company: 'MyIntent.io',
    shortName: 'MyIntent.io',
    role: 'Software engineering intern, full stack',
    period: 'August to November 2024',
    blurb: 'Document upload and retrieval for an RFP writing tool.',
    description: [
      'The product drafts business documents from what a customer enters. I built the upload screen, the document storage, and the retrieval step that lets the model work from a customer’s own files.',
    ],
    builtWith: 'Next.js, NestJS, OpenAI and Gemini APIs',
  },
];

export function WorkSection({ onGoHome, isFlipped, isReducedMotion = false }: {
  onGoHome: () => void;
  isFlipped: boolean;
  isReducedMotion?: boolean;
}) {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const reduceMotion = Boolean(useReducedMotion()) || isReducedMotion;
  const { x, y } = useCursorMotion(reduceMotion || expandedId !== null);
  const expanded = workItems.find((item) => item.id === expandedId);

  return (
    <motion.section aria-label="Work experience" className={`fixed inset-0 ${expanded ? 'z-[60]' : 'z-30'}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className={`absolute inset-0 ${isFlipped ? 'bg-white/85' : 'bg-black/85'}`} onClick={onGoHome} />

      <div className="absolute inset-0 overflow-y-auto px-4 pb-24 pt-20 lg:hidden">
        <div className="mx-auto grid max-w-lg gap-3">
          {workItems.map((item) => (
            <button key={item.id} type="button" onClick={() => setExpandedId(item.id)} className="flex gap-4 rounded-lg border border-black/30 bg-white p-4 text-left text-black">
              <Index item={item} />
              <CardText item={item} />
            </button>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        {workItems.map((item, index) => (
          <HandCard
            key={item.id}
            item={item}
            index={index}
            isFocused={focusedIndex === index}
            onFocus={() => setFocusedIndex(index)}
            onOpen={() => setExpandedId(item.id)}
            cursorX={x}
            cursorY={y}
          />
        ))}
      </div>

      <AnimatePresence>
        {expanded && <WorkDetails item={expanded} onClose={() => setExpandedId(null)} isFlipped={isFlipped} />}
      </AnimatePresence>
    </motion.section>
  );
}

function Index({ item }: { item: WorkItem }) {
  return (
    <span aria-hidden="true" className="flex w-6 shrink-0 flex-col items-center font-serif text-2xl font-semibold leading-none">
      {item.rank}
      <span className="mt-1 text-xl leading-none">♠</span>
    </span>
  );
}

function CardText({ item }: { item: WorkItem }) {
  return (
    <span className="block min-w-0">
      <span className="block font-serif text-2xl font-semibold leading-tight">{item.shortName}</span>
      <span className="mt-2 block text-[15px] leading-snug">{item.role}</span>
      <span className="mt-1 block text-sm text-black/65">{item.period}</span>
      <span className="mt-3 block text-[15px] leading-snug text-black/80">{item.blurb}</span>
    </span>
  );
}

function HandCard({ item, index, isFocused, onFocus, onOpen, cursorX, cursorY }: {
  item: WorkItem;
  index: number;
  isFocused: boolean;
  onFocus: () => void;
  onOpen: () => void;
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
}) {
  const [step, setStep] = useState(300);
  useEffect(() => {
    const update = () => setStep(Math.min(312, (window.innerWidth - 340) / 3));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const fromCenter = index - (workItems.length - 1) / 2;
  const rotateX = useTransform(cursorY, [-1, 1], [4, -4]);
  const rotateY = useTransform(cursorX, [-1, 1], [-5, 5]);

  return (
    <div className="absolute inset-0 flex items-end justify-center">
      <motion.button
        type="button"
        onClick={onOpen}
        onFocus={onFocus}
        onHoverStart={onFocus}
        aria-label={`Open ${item.company}`}
        initial={{ y: 700 }}
        animate={{ x: fromCenter * step, y: (isFocused ? 20 : 70) + fromCenter ** 2 * 16, rotate: fromCenter * 5 }}
        transition={{ type: 'spring', damping: 26, stiffness: 150 }}
        style={{ rotateX, rotateY, transformPerspective: 1100, zIndex: index }}
        className="pointer-events-auto absolute flex aspect-[5/7] w-[300px] cursor-pointer gap-4 rounded-2xl border border-black/30 bg-white p-5 text-left text-black shadow-[0_8px_24px_rgba(0,0,0,.45)]"
      >
        <Index item={item} />
        <span className="block" style={{ maxWidth: step - 84 }}><CardText item={item} /></span>
      </motion.button>
    </div>
  );
}

function WorkDetails({ item, onClose, isFlipped }: { item: WorkItem; onClose: () => void; isFlipped: boolean }) {
  const surface = isFlipped ? 'bg-white text-black border-black/20' : 'bg-black text-white border-white/25 [color-scheme:dark]';
  const soft = isFlipped ? 'text-black/75' : 'text-white/80';
  const line = isFlipped ? 'border-black/20' : 'border-white/25';

  return (
    <AccessibleDialog label={`${item.company} work experience`} onClose={onClose}>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/80" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className={`relative max-h-[calc(100dvh-2rem)] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-xl border px-6 pb-10 pt-6 sm:px-12 ${surface}`}
        >
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">{item.company}</h2>
            <button type="button" onClick={onClose} className="-mr-2 min-h-11 shrink-0 cursor-pointer px-2 text-sm underline underline-offset-4">Close</button>
          </div>
          <p className="mt-2 text-lg">{item.role}</p>
          <p className={`text-base ${soft}`}>{item.period}</p>
          <div className={`mt-6 space-y-4 text-[17px] leading-relaxed ${soft}`}>
            {item.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {item.publication && (
            <div className={`mt-6 border-t pt-5 ${line}`}>
              <a href={item.publication.href} target="_blank" rel="noopener noreferrer" className="text-base font-semibold leading-relaxed underline underline-offset-4">{item.publication.title}</a>
              <p className={`mt-2 text-[15px] ${soft}`}>{item.publication.citation}</p>
            </div>
          )}
          <p className={`mt-6 border-t pt-5 text-[15px] ${line} ${soft}`}>Built with {item.builtWith}.</p>
        </motion.div>
      </div>
    </AccessibleDialog>
  );
}
