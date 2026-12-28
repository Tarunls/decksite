'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AccessibleDialog } from './AccessibleDialog';

const email = 'tarunlsankar@gmail.com';
const links = [
  { name: 'GitHub', href: 'https://github.com/tarunls' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/tarunls' },
  { name: 'Resume (PDF)', href: '/Tarun-Sankar-Resume.pdf' },
];

export function ContactSection({ onClose, isFlipped = false }: { onClose: () => void; isFlipped?: boolean }) {
  const [copyLabel, setCopyLabel] = useState('Copy address');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copyEmail = async () => {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Could not copy');
    }
    timer.current = setTimeout(() => setCopyLabel('Copy address'), 2500);
  };

  return (
    <AccessibleDialog label="Contact Tarun Sankar" onClose={onClose}>
      <motion.section
        className={`fixed inset-0 z-[100] flex flex-col overflow-y-auto px-6 py-8 sm:px-12 ${isFlipped ? 'bg-white text-black' : 'bg-black text-white'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <button type="button" onClick={onClose} className="min-h-11 cursor-pointer self-end text-base underline underline-offset-4">Close</button>
        <div className="my-auto max-w-5xl">
          <p className="text-lg">
            <span aria-hidden="true" className={isFlipped ? 'text-red-700' : 'text-red-500'}>♦ </span>
            Email is the best way to reach me.
          </p>
          <a href={`mailto:${email}`} className="mt-4 block break-words font-serif text-[clamp(1.6rem,6.2vw,4.75rem)] font-semibold leading-tight underline decoration-2 underline-offset-[0.15em]">
            {email}
          </a>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-base">
            <button type="button" onClick={copyEmail} aria-live="polite" className="min-h-11 cursor-pointer underline underline-offset-4">{copyLabel}</button>
            {links.map(({ name, href }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">{name}</a>
            ))}
          </div>
        </div>
      </motion.section>
    </AccessibleDialog>
  );
}
