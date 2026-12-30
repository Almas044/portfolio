import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { HeroStickerArt } from '../ui/HeroStickerArt';
import { AnimatedScribble, MagneticButton } from '../ui/ArtisticAccents';

export const HeroSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between px-5 pt-28 pb-10 sm:px-8 md:pt-32"
    >
      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Tactile Cut-Paper Portrait Sticker */}
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          {/* Small handwritten-style margin annotation */}
          <div className="mb-3 hidden items-center gap-2 font-mono text-[11px] tracking-wider text-[#A2A5B3] lg:flex">
            <span className="text-[#F4E342]">↳</span>
            <span>ALMAS MANDLIK // {PROFILE.location.toUpperCase()}</span>
          </div>
          <HeroStickerArt />
        </div>

        {/* Right: Magazine-Cover Editorial Typography */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#A2A5B3]"
          >
            <span className="h-[1px] w-8 bg-[#F4E342]" />
            <span>EDITION 2026 · DEVELOPER PORTFOLIO</span>
          </motion.div>

          {/* Expressive Mixed-Weight Headline */}
          <h1 className="leading-[0.88] tracking-tight">
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="block font-heading text-3xl font-normal tracking-tight text-[#F1F0E9]/85 sm:text-5xl md:text-6xl"
            >
              HEY, I&apos;M
            </motion.span>

            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 block font-display text-[3.75rem] text-[#F1F0E9] sm:text-7xl md:text-8xl xl:text-[6.75rem]"
            >
              ALMAS<span className="text-[#F4E342]">.</span>
            </motion.span>
          </h1>

          {/* Hand-drawn Yellow Sketch Line */}
          <AnimatedScribble
            d="M2 16 C 84 8, 175 22, 268 11 L 254 4 M 268 11 L 255 20"
            viewBox="0 0 280 26"
            className="mt-3 h-5 w-52 sm:w-68"
            stroke="#F4E342"
            strokeWidth={2.75}
            delay={0.45}
            duration={0.95}
            triggerOnMount
          />

          {/* Editorial Sub-statement + Serif Italic Tagline */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
            className="mt-7 max-w-2xl border-l border-[#F1F0E9]/20 pl-5"
          >
            <p className="font-heading text-lg leading-snug font-medium text-[#F1F0E9] sm:text-xl md:text-2xl">
              Building digital experiences &amp; exploring{' '}
              <span className="font-serif text-2xl italic text-[#F4E342] sm:text-3xl">
                intelligent technology.
              </span>
            </p>
            <p className="mt-3 font-mono text-xs tracking-wider text-[#A2A5B3]">
              {PROFILE.heroRoles}
            </p>
          </motion.div>

          {/* Compact Narrative */}
          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-6 max-w-xl font-body text-sm leading-relaxed text-[#A2A5B3] sm:text-base"
          >
            <span className="text-[#F1F0E9]">{PROFILE.tagline}</span> B.Tech Computer Engineering
            student at {PROFILE.shortInstitution} ({PROFILE.period}), focused on practical full-stack
            products and applied machine learning.
          </motion.p>

          {/* Understated Editorial Actions */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-7"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2.5 bg-[#F4E342] px-6 py-3.5 font-mono text-xs font-semibold tracking-widest text-[#080A12] uppercase transition-colors hover:bg-[#F1F0E9]"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => scrollTo('connect')}
              className="group inline-flex items-center gap-1.5 border-b border-[#F1F0E9]/35 pb-1 font-mono text-xs tracking-widest text-[#F1F0E9] uppercase transition-colors hover:border-[#F4E342] hover:text-[#F4E342]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Minimal Bottom Baseline */}
      <motion.div
        initial={prefersReduced ? undefined : { opacity: 0 }}
        animate={prefersReduced ? undefined : { opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        className="mx-auto mt-12 flex w-full max-w-7xl flex-col items-start justify-between gap-2 border-t border-[#F1F0E9]/10 pt-5 font-mono text-[11px] tracking-[0.16em] text-[#A2A5B3] sm:flex-row sm:items-center"
      >
        <span>{PROFILE.altTagline.toUpperCase()}</span>
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="text-[#F1F0E9] transition-colors hover:text-[#F4E342]"
        >
          SCROLL TO EXPLORE ↓
        </button>
      </motion.div>
    </section>
  );
};
