import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { JOURNEY_ITEMS } from '../../data/portfolio';

export const JourneySection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="journey" className="relative bg-[#080A12] px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F1F0E9]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              04 / EXPERIENCE &amp; MILESTONES
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              THE JOURNEY{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">so far.</span>
            </h2>
          </div>

          <p className="max-w-md font-body text-sm leading-relaxed text-[#A2A5B3]">
            Internships, competitive university hackathons, and structured AI programs shaping my
            engineering foundation.
          </p>
        </div>

        {/* Refined Editorial Timeline */}
        <div className="relative">
          {/* Thin Vertical Spine on Desktop */}
          <motion.div
            initial={prefersReduced ? undefined : { scaleY: 0 }}
            whileInView={prefersReduced ? undefined : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            className="absolute top-0 bottom-0 left-[7px] w-[1px] bg-[#F1F0E9]/15 md:left-[260px]"
          />

          <div className="divide-y divide-[#F1F0E9]/10">
            {JOURNEY_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative grid grid-cols-1 gap-4 py-10 pl-8 md:grid-cols-[260px_1fr] md:gap-12 md:pl-0"
              >
                {/* Minimal Marker Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-12 left-[3.5px] h-2 w-2 rounded-full bg-[#F4E342] md:left-[256.5px]"
                />

                {/* Left Date & Category Column */}
                <div className="md:pr-10 md:text-right">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#F4E342]">
                    {item.period}
                  </span>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-[#A2A5B3]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#F1F0E9]/70">{item.status}</p>
                </div>

                {/* Right Editorial Content Column */}
                <div className="md:pl-4">
                  <h3 className="font-heading text-xl font-bold text-[#F1F0E9] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#A2A5B3]">{item.organization}</p>

                  <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-[#F1F0E9]/85 sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-4 max-w-2xl space-y-1.5">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-[#A2A5B3] sm:text-sm"
                      >
                        <span className="mt-2 h-[1px] w-3 shrink-0 bg-[#F4E342]/70" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
