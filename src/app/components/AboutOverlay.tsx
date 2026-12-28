'use client';

import { AnimatePresence, motion } from 'motion/react';
import { AccessibleDialog } from './AccessibleDialog';

interface AboutOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  isFlipped: boolean;
}

const skills = [
  ['Languages', 'Python, TypeScript, JavaScript, C, C++, Java, SQL, Bash'],
  ['Web', 'React, Next.js, Node.js, Express, NestJS, FastAPI, PostgreSQL'],
  ['Infrastructure', 'Google Cloud, Azure, Docker, Kubernetes, Terraform, Argo, Harness, OpenObserve'],
  ['LLM work', 'Tool calling, retrieval, MCP servers'],
];

export function AboutOverlay({ isOpen, onClose, isFlipped }: AboutOverlayProps) {
  const surface = isFlipped ? 'bg-white text-black' : 'bg-black text-white [color-scheme:dark]';
  const line = isFlipped ? 'border-black/20' : 'border-white/25';
  const soft = isFlipped ? 'text-black/75' : 'text-white/80';

  return (
    <AnimatePresence>
      {isOpen && (
        <AccessibleDialog label="About Tarun Sankar" onClose={onClose}>
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/70" />
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: 1.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              className={`relative max-h-[calc(100dvh-2rem)] w-full max-w-[680px] overflow-y-auto overscroll-contain rounded-xl border px-6 pb-10 pt-6 sm:px-12 ${surface} ${line}`}
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl font-semibold sm:text-4xl">About</h2>
                <button type="button" onClick={onClose} className="-mr-2 min-h-11 cursor-pointer px-2 text-sm underline underline-offset-4">Close</button>
              </div>

              <div className={`mt-6 space-y-4 text-[17px] leading-relaxed ${soft}`}>
                <p>
                  I study computer engineering at UT Dallas and graduate in May 2027. Last summer I was at NorthMark
                  Compute &amp; Cloud, building monitoring and diagnostic tools for the network engineers there.
                </p>
                <p>
                  Since 2024 I have also worked on ScintPi, writing the real-time C processing for a Raspberry Pi receiver that measures how
                  GPS signals flicker as they cross the ionosphere. It runs on 35 active stations in 11 countries,
                  and I am first author on{' '}
                  <a href="https://doi.org/10.1186/s40623-026-02585-7" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">the paper about it</a>.
                </p>
              </div>

              <a href="/Tarun-Sankar-Resume.pdf" className="mt-6 inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4">
                Resume (PDF)
              </a>

              <dl className={`mt-6 border-t text-base ${line}`}>
                {skills.map(([label, items]) => (
                  <div key={label} className={`grid gap-1 border-b py-3 sm:grid-cols-[9rem_1fr] ${line}`}>
                    <dt className="font-semibold">{label}</dt>
                    <dd className={soft}>{items}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </AccessibleDialog>
      )}
    </AnimatePresence>
  );
}
