import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Starburst, AnimatedScribble } from './ArtisticAccents';

const ANNOTATIONS = [
  'fig. 01 — building full-stack products & applied AI',
  'fig. 01 — B.Tech CE @ NMIMS Hyderabad (2025–2029)',
  'fig. 01 — Formula 1 strategy & clean architecture',
];

export const HeroStickerArt: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [noteIdx, setNoteIdx] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 22 });

  const rotateX = useTransform(springY, [-180, 180], [4, -4]);
  const rotateY = useTransform(springX, [-180, 180], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={prefersReduced ? undefined : { opacity: 0, y: 18, rotate: -1.5 }}
      animate={prefersReduced ? undefined : { opacity: 1, y: 0, rotate: -1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[410px] select-none"
      style={prefersReduced ? undefined : { perspective: 1000 }}
    >
      {/* Subtle halftone block offset behind portrait */}
      <div
        aria-hidden="true"
        className="halftone-dots pointer-events-none absolute -top-5 -left-5 h-44 w-44 opacity-50"
      />

      {/* Restrained single yellow starburst mark */}
      <div className="pointer-events-none absolute -top-5 -right-3 z-20">
        <Starburst size={48} color="#F4E342" points={8} animateSlow rotateDuration={48} />
      </div>

      {/* Hand-drawn yellow annotation squiggle */}
      <AnimatedScribble
        d="M8 52 L 38 18 L 54 44 L 94 12 L 108 38"
        viewBox="0 0 120 62"
        className="pointer-events-none absolute -top-8 left-6 z-20 h-12 w-28"
        stroke="#F4E342"
        strokeWidth={3}
        delay={0.45}
        duration={0.9}
        triggerOnMount
      />

      {/* Tactile Cut-Paper Sticker Portrait */}
      <motion.div
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        whileHover={prefersReduced ? undefined : { scale: 1.012 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="sticker-depth relative cursor-pointer"
        onClick={() => setNoteIdx((prev) => (prev + 1) % ANNOTATIONS.length)}
        role="button"
        tabIndex={0}
        aria-label="Portrait of Almas Mandlik. Click to cycle editorial caption."
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setNoteIdx((prev) => (prev + 1) % ANNOTATIONS.length);
          }
        }}
      >
        <svg
          viewBox="0 0 460 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
        >
          <defs>
            <clipPath id="portraitStickerClip">
              <polygon points="62,64 138,46 226,58 312,42 378,64 410,128 398,215 415,300 390,384 334,439 240,430 158,448 79,422 47,350 58,266 42,180" />
            </clipPath>
            <linearGradient id="portraitRimShade" x1="40" y1="40" x2="420" y2="450" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#101633" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#080A12" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#080A12" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Warm-white cut-paper backing */}
          <polygon
            points="48,48 130,28 224,42 318,22 392,46 430,120 416,214 436,304 408,398 344,462 242,450 154,470 62,442 26,358 38,268 20,176"
            fill="#F1F0E9"
          />

          {/* Inner dark ink framing edge */}
          <polygon
            points="58,58 134,40 224,52 314,34 382,57 418,124 404,214 423,301 397,391 338,447 240,438 156,456 72,429 39,353 50,266 33,178"
            fill="#080A12"
          />

          {/* User Portrait */}
          <g clipPath="url(#portraitStickerClip)">
            <rect x="30" y="30" width="400" height="430" fill="#0D1020" />
            <image
              href={`${import.meta.env.BASE_URL}almas-portrait.jpg`}
              x="28"
              y="-212"
              width="404"
              height="718"
              preserveAspectRatio="xMidYMin slice"
            />
            <rect x="30" y="30" width="400" height="430" fill="url(#portraitRimShade)" />
          </g>

          {/* Minimalist corner ink/yellow studio mark */}
          <path
            d="M84 402 Q 112 384, 134 406 T 180 398"
            stroke="#F4E342"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </motion.div>

      {/* Quiet Editorial Margin Caption */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F1F0E9]/15 pt-2.5 font-mono text-[11px] text-[#A2A5B3]">
        <span className="truncate">{ANNOTATIONS[noteIdx]}</span>
        <span className="ml-3 shrink-0 text-[#F4E342]">almas04</span>
      </div>
    </motion.div>
  );
};
