'use client';

import { motion, useTransform, MotionValue, Transition } from 'motion/react';
import { useCursorMotion } from '../../lib/useCursorMotion';
import { ImageWithFallback } from './ImageWithFallback';
import { useEffect, useMemo, useState } from 'react';
import {cardImages, antiCardImages} from '../../lib/constants';

interface BackgroundCardsProps {
  imageUrl?: string;
  shuffleCount?: number;
  isShuffling?: boolean;
  isFlipped?: boolean;
  isReducedMotion?: boolean;
}

interface CardData {
  x: string;
  y: string;
  rotation: number;
  z: number;
  parallax: number;
}

interface CardProps {
  card: CardData;
  index: number;
  smoothX: MotionValue<number>;
  smoothY: MotionValue<number>;
  imageUrl: string;
  isShuffling: boolean;
  isFlipped: boolean;
  isReducedMotion: boolean;
}

const initialCards: CardData[] = [
    { x: '10%', y: '10%', rotation: -15, z: -100, parallax: 0.4 },
    { x: '35%', y: '25%', rotation: -30, z: -200, parallax: 0.2 },
    { x: '25%', y: '25%', rotation: 10, z: -80, parallax: 0.5 },
    { x: '45%', y: '35%', rotation: 35, z: -40, parallax: 0.7 },
    { x: '20%', y: '5%', rotation: 55, z: -140, parallax: 0.35 },
    { x: '85%', y: '12%', rotation: 20, z: -90, parallax: 0.45 },
    { x: '65%', y: '20%', rotation: -25, z: -160, parallax: 0.3 },
    { x: '95%', y: '30%', rotation: 15, z: -45, parallax: 0.7 },
    { x: '60%', y: '40%', rotation: 40, z: -130, parallax: 0.35 },
    { x: '92%', y: '18%', rotation: -50, z: -100, parallax: 0.4 },
    { x: '12%', y: '85%', rotation: 35, z: -60, parallax: 0.6 },
    { x: '28%', y: '75%', rotation: -20, z: -150, parallax: 0.3 },
    { x: '40%', y: '90%', rotation: -40, z: -30, parallax: 0.8 },
    { x: '30%', y: '35%', rotation: 50, z: -80, parallax: 0.5 },
    { x: '8%', y: '55%', rotation: 10, z: -170, parallax: 0.25 },
    { x: '88%', y: '88%', rotation: -25, z: -70, parallax: 0.55 },
    { x: '65%', y: '65%', rotation: -15, z: -40, parallax: 0.7 },
    { x: '90%', y: '70%', rotation: -50, z: -30, parallax: 0.8 },
    { x: '72%', y: '92%', rotation: -40, z: -120, parallax: 0.4 },
    { x: '85%', y: '55%', rotation: 20, z: -160, parallax: 0.3 },
    { x: '50%', y: '50%', rotation: 45, z: -100, parallax: 0.4 },
    { x: '40%', y: '60%', rotation: -30, z: -80, parallax: 0.5 },
    { x: '95%', y: '55%', rotation: 35, z: -120, parallax: 0.8 },
    { x: '50%', y: '20%', rotation: -15, z: -150, parallax: 0.3 },
    { x: '60%', y: '80%', rotation: -15, z: -60, parallax: 0.3 },
    { x: '50%', y: '70%', rotation: -15, z: -60, parallax: 0.5 }
];

// Scattered cards stay out of the areas that hold text: the nav, the name, and the footer controls.
function overlapsText(card: CardData, compact: boolean) {
  const x = parseFloat(card.x);
  const y = parseFloat(card.y);
  if (compact) return y < 46 || y > 82;
  return (x < 60 && y > 17 && y < 83) || (x > 36 && y < 20) || (x < 18 && y > 80) || (x > 80 && y > 82);
}

export function BackgroundCards({ 
  imageUrl, 
  shuffleCount = 0, 
  isShuffling = false,
  isFlipped = false,
  isReducedMotion = false
}: BackgroundCardsProps) {
  
  const [isMounted, setIsMounted] = useState(false);
  const [layout, setLayout] = useState<CardData[]>(initialCards);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const query = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsCompact(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (shuffleCount > 0) {
      const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const newRandomLayout = initialCards.map(() => {
        return {
          x: `${Math.floor(randomRange(5, 95))}%`, 
          y: `${Math.floor(randomRange(5, 95))}%`,
          rotation: Math.floor(randomRange(-60, 60)),
          z: Math.floor(randomRange(-200, -30)),
          parallax: Number(randomRange(0.2, 0.8).toFixed(2))
        };
      });

      setLayout(newRandomLayout);
    }
  }, [shuffleCount]);

  const activeImageSet = (isFlipped && antiCardImages.length > 0) 
    ? antiCardImages 
    : cardImages;

  const shuffledIndices = useMemo(() => {
    if (!isMounted) return Array.from({ length: 60 }, (_, i) => i);
    const length = Math.max(cardImages.length, antiCardImages.length);
    const indices = Array.from({ length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }, [shuffleCount, isMounted, cardImages.length, antiCardImages.length]);

  const { x: smoothX, y: smoothY } = useCursorMotion(isReducedMotion);

  return (
    <>
      <div 
        aria-hidden="true" 
        className="fixed left-0 top-0 w-0 h-0 overflow-hidden opacity-0 pointer-events-none z-[-1]"
      >
        {antiCardImages.map((img, i) => (
           <ImageWithFallback 
             key={i} 
             src={img} 
             alt="" 
             sizes="160px" 
             priority
           />
        ))}
      </div>

      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ perspective: '1000px' }}
      >
        {isMounted && layout.filter((card) => !overlapsText(card, isCompact)).map((card, index) => {
          const shuffledIndex = shuffledIndices[index % shuffledIndices.length];
          const specificImage = activeImageSet.length > 0 
            ? activeImageSet[shuffledIndex % activeImageSet.length] 
            : imageUrl || '';

          return (
            <Card 
              key={index} 
              index={index}
              card={card}
              smoothX={smoothX} 
              smoothY={smoothY} 
              imageUrl={specificImage}
              isShuffling={isShuffling}
              isFlipped={isFlipped} 
              isReducedMotion={isReducedMotion}
            />
          );
        })}
      </div>
    </>
  );
}

function Card({ card, index, smoothX, smoothY, imageUrl, isShuffling, isFlipped, isReducedMotion }: CardProps) {
  const x = useTransform(smoothX, [-1, 1], [-50 * card.parallax, 50 * card.parallax]);
  const y = useTransform(smoothY, [-1, 1], [-50 * card.parallax, 50 * card.parallax]);
  const rotateX = useTransform(smoothY, [-1, 1], [15 * card.parallax, -15 * card.parallax]);
  const rotateY = useTransform(smoothX, [-1, 1], [-15 * card.parallax, 15 * card.parallax]);

  const transitionStrategy: Transition = isReducedMotion 
    ? { duration: 0.8, ease: "easeInOut" } 
    : { duration: 1.2, delay: index * 0.01, type: "spring", stiffness: 40, damping: 15 };

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0, 
        left: card.x, 
        top: card.y,
        rotateZ: card.rotation,
        z: card.z
      }}
      animate={{ 
        opacity: 1, 
        scale: 0.5,
        left: card.x, 
        top: card.y,
        rotateZ: card.rotation,
        z: card.z
      }}
      transition={transitionStrategy}
      style={{
        // Motion Values (GPU)
        x: isReducedMotion ? 0 : x,
        y: isReducedMotion ? 0 : y,
        rotateX: isReducedMotion ? 0 : rotateX,
        rotateY: isReducedMotion ? 0 : rotateY,
        
        position: 'absolute',
        transformStyle: isReducedMotion ? 'flat' : 'preserve-3d',
        translateX: '-50%',
        translateY: '-50%',
        
        willChange: isReducedMotion ? 'auto' : 'transform',
        
        backfaceVisibility: 'hidden', 
      }}
    >
      <motion.div 
        className={`w-[25vw] md:w-[15vw] h-[35vw] md:h-[21vw] max-w-[250px] max-h-[350px] rounded-lg overflow-hidden border ${isFlipped ? 'border-black/20 bg-gray-100' : 'border-white/10 bg-white'}`}
        style={{ 
            boxShadow: '0 4px 15px -5px rgba(0,0,0,0.4)',
        }}
        animate={{
            filter: (isShuffling && !isReducedMotion) ? 'brightness(0.8)' : 'none',
            scale: (isShuffling && !isReducedMotion) ? 0.9 : 1, 
        }}
        transition={{ duration: 2, ease: 'easeInOut' }}
      >
        <ImageWithFallback 
            src={imageUrl} 
            alt="" 
            className="w-full h-full object-cover" 
            sizes="(max-width: 768px) 25vw, 15vw" 
        />
        <div className={`absolute inset-0 ${isFlipped ? 'bg-black/10' : 'bg-black/25'}`} />
      </motion.div>
    </motion.div>
  );
}
