import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { F1_TELEMETRY_PRINCIPLES } from '../../data/portfolio';
import { AnimatedScribble } from '../ui/ArtisticAccents';

export const BeyondSection: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="beyond" className="relative bg-[#080A12] px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Motorsport Editorial Narrative */}
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              06 / OFF THE KEYBOARD · FORMULA 1
            </span>

            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              WHEN I&apos;M NOT{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">coding.</span>
            </h2>

            <p className="mt-6 font-body text-base leading-relaxed text-[#A2A5B3] sm:text-lg">
              I&apos;m fascinated by{' '}
              <span className="text-[#F1F0E9]">Formula 1</span>—especially race strategy, precision
              engineering, performance optimization, and pit-wall decision-making. Turning live
              telemetry into calm decisions under pressure mirrors how I approach software builds.
            </p>

            {/* Telemetry Principle Rows */}
            <div className="mt-9 divide-y divide-[#F1F0E9]/10 border-y border-[#F1F0E9]/10">
              {F1_TELEMETRY_PRINCIPLES.map((item) => (
                <div key={item.label} className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-heading text-sm font-bold tracking-wider text-[#F1F0E9]">
                      {item.label}
                    </h3>
                    <span className="font-mono text-[10px] tracking-widest text-[#F4E342]">
                      {item.code}
                    </span>
                  </div>
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-[#A2A5B3] sm:text-sm">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dark Motorsport Telemetry Panel */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="border border-[#F1F0E9]/15 bg-[#05060C] p-6 lg:col-span-6"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#F1F0E9]/10 pb-3 font-mono text-[11px] text-[#A2A5B3]">
              <span className="text-[#F4E342]">CIRCUIT TRACE // TELEMETRY</span>
              <span>SECTOR 01 — 03</span>
            </div>

            <svg viewBox="0 0 420 250" fill="none" className="h-auto w-full">
              <path
                d="M0 62 H420 M0 125 H420 M0 188 H420 M105 0 V250 M210 0 V250 M315 0 V250"
                stroke="#F1F0E9"
                strokeOpacity="0.05"
              />

              {/* Track Base Hairline */}
              <path
                d="M74 184 C 38 184, 34 124, 72 98 L 146 50 C 174 32, 224 38, 238 68 C 252 94, 292 98, 320 72 C 352 42, 390 74, 372 124 C 356 168, 314 142, 290 168 C 270 190, 290 216, 240 214 L 118 206 C 94 205, 84 184, 74 184 Z"
                stroke="#263DA8"
                strokeWidth="8"
                strokeOpacity="0.45"
                strokeLinejoin="round"
              />

              {/* Racing Line */}
              <path
                d="M74 184 C 38 184, 34 124, 72 98 L 146 50 C 174 32, 224 38, 238 68 C 252 94, 292 98, 320 72 C 352 42, 390 74, 372 124 C 356 168, 314 142, 290 168 C 270 190, 290 216, 240 214 L 118 206 C 94 205, 84 184, 74 184 Z"
                stroke="#F4E342"
                strokeWidth="1.75"
                strokeDasharray="5 5"
              />

              {!prefersReduced && (
                <circle r="4.5" fill="#F4E342">
                  <animateMotion
                    dur="9s"
                    repeatCount="indefinite"
                    path="M74 184 C 38 184, 34 124, 72 98 L 146 50 C 174 32, 224 38, 238 68 C 252 94, 292 98, 320 72 C 352 42, 390 74, 372 124 C 356 168, 314 142, 290 168 C 270 190, 290 216, 240 214 L 118 206 C 94 205, 84 184, 74 184 Z"
                  />
                </circle>
              )}

              <text x="64" y="82" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                S1 · APEX
              </text>
              <text x="308" y="44" fill="#F4E342" fontFamily="JetBrains Mono, monospace" fontSize="10">
                S2 · CHICANE
              </text>
              <text x="166" y="234" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="10">
                PIT STRAIGHT
              </text>
            </svg>

            <div className="mt-4 border-t border-[#F1F0E9]/10 pt-3">
              <AnimatedScribble
                d="M4 24 L42 24 L58 8 L76 22 L114 6 L142 20 L180 4 L214 22 L252 10 L290 24 L340 16"
                viewBox="0 0 344 30"
                className="h-6 w-full"
                stroke="#F4E342"
                strokeWidth={1.8}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
