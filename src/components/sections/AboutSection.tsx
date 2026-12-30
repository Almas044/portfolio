import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_PILLARS, PROFILE } from '../../data/portfolio';

export const AboutSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative border-y border-[#F1F0E9]/10 bg-[#0D1020] px-5 py-24 sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Editorial Header */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#F1F0E9]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              01 / IDENTITY &amp; APPROACH
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              A LITTLE{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">about me.</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#A2A5B3]">
            {PROFILE.shortInstitution.toUpperCase()} · {PROFILE.period}
          </span>
        </div>

        {/* Asymmetrical 12-col Editorial Spread */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left 7 Columns: Editorial Narrative */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-heading text-2xl leading-snug font-medium text-[#F1F0E9] sm:text-3xl">
              I&apos;m Almas, a Computer Engineering student at{' '}
              <span className="border-b border-[#F4E342]/60 text-[#F1F0E9]">NMIMS Hyderabad</span>{' '}
              exploring how full-stack engineering and artificial intelligence solve real-world
              challenges.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 font-body text-base leading-relaxed text-[#A2A5B3] sm:grid-cols-2">
              <p>
                My interests revolve around full-stack development, machine learning, scalable
                backend systems, and clean software engineering.
              </p>
              <p>
                I believe the best way to learn technology is to build with it—from shipping web
                prototypes to collaborating under tight hackathon build clocks.
              </p>
            </div>

            {/* Clean Typographic Index of Focus Roles */}
            <div className="mt-10 border-t border-[#F1F0E9]/12 pt-6">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#A2A5B3]">
                CURRENT POSITIONING
              </span>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#F1F0E9]/85">
                {PROFILE.positioningTags.map((tag, idx) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    <span className="text-[#F4E342]">0{idx + 1}</span>
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right 5 Columns: Ruled 3-Row Index (No Boxed Cards) */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-[#F1F0E9]/12 border-y border-[#F1F0E9]/12">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={prefersReduced ? undefined : { opacity: 0, x: 16 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group py-6 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#F4E342]">{pillar.number}</span>
                      <h3 className="font-heading text-xl font-bold tracking-wide text-[#F1F0E9] transition-colors group-hover:text-[#F4E342]">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-[#A2A5B3] opacity-0 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </div>
                  <p className="mt-2.5 pl-8 font-body text-sm text-[#F1F0E9]/85">
                    {pillar.description}
                  </p>
                  <p className="mt-1 pl-8 font-body text-xs leading-relaxed text-[#A2A5B3]">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
