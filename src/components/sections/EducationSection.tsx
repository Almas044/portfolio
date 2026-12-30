import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CAMPUS_COMMUNITIES, PROFILE } from '../../data/portfolio';

export const EducationSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="relative border-y border-[#F1F0E9]/10 bg-[#101633] px-5 py-24 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top University Statement */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-8 border-b border-[#F1F0E9]/15 pb-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              05 / EDUCATION &amp; COMMUNITIES
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              WHERE I LEARN{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">&amp; grow.</span>
            </h2>
            <p className="mt-6 font-heading text-xl font-medium text-[#F1F0E9] sm:text-2xl">
              {PROFILE.institution}
            </p>
            <p className="mt-2 font-body text-base text-[#A2A5B3]">{PROFILE.degree}</p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#A2A5B3]">
              DURATION
            </span>
            <p className="mt-1 font-display text-3xl text-[#F4E342] sm:text-4xl">
              {PROFILE.period}
            </p>
            <p className="mt-1 font-mono text-xs text-[#F1F0E9]/75">{PROFILE.location}</p>
          </div>
        </motion.div>

        {/* Campus Communities — Open Ruled Columns */}
        <div className="mt-12">
          <p className="mb-8 font-mono text-[11px] tracking-[0.22em] text-[#A2A5B3]">
            CAMPUS COMMUNITIES &amp; TECHNICAL INTERESTS
          </p>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_COMMUNITIES.map((club, idx) => (
              <motion.div
                key={club.code}
                initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="border-t border-[#F1F0E9]/20 pt-5"
              >
                <span className="font-mono text-xs text-[#F4E342]">{club.code}</span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#F1F0E9]">{club.name}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-[#A2A5B3]">
                  {club.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
