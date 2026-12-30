import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Github, Linkedin, Copy, Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { AnimatedScribble, MagneticButton } from '../ui/ArtisticAccents';

export const ConnectSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="connect" className="relative bg-[#080A12] px-5 pt-28 pb-12 sm:px-8 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="border-t border-[#F1F0E9]/15 pt-16"
        >
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
            08 / LET&apos;S CONNECT
          </span>

          <h2 className="mt-5 max-w-4xl font-display text-5xl leading-[0.9] tracking-tight text-[#F1F0E9] sm:text-7xl md:text-8xl">
            HAVE AN IDEA?{' '}
            <span className="block font-serif font-normal italic text-[#F4E342]">
              Let&apos;s build it.
            </span>
          </h2>

          <AnimatedScribble
            d="M4 16 Q 110 4, 210 14 T 380 10"
            viewBox="0 0 390 24"
            className="mt-4 h-4 w-56 sm:w-80"
            stroke="#F4E342"
            strokeWidth={2.5}
          />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <p className="font-body text-base leading-relaxed text-[#A2A5B3] sm:text-lg lg:col-span-6">
              I&apos;m always interested in meeting people who enjoy building, experimenting, and
              solving interesting problems. Whether it&apos;s a project, hackathon, collaboration,
              or just a conversation about technology, let&apos;s connect.
            </p>

            {/* Interactive Email Copy + Direct Actions */}
            <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:items-end">
              <div className="flex flex-wrap items-center gap-4 border-b border-[#F1F0E9]/25 pb-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm text-[#F1F0E9] transition-colors hover:text-[#F4E342] sm:text-base"
                >
                  {PROFILE.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-1.5 border border-[#F1F0E9]/20 px-3 py-1 font-mono text-[11px] tracking-wider text-[#F4E342] uppercase transition-colors hover:border-[#F4E342]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1"
                      >
                        <Check className="h-3 w-3" />
                        Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3 w-3" />
                        Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <MagneticButton
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[#F4E342] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-[#080A12] uppercase transition-colors hover:bg-[#F1F0E9]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Me</span>
                </MagneticButton>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#F1F0E9]/30 pb-0.5 font-mono text-xs tracking-widest text-[#F1F0E9] uppercase transition-colors hover:border-[#F4E342] hover:text-[#F4E342]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#F1F0E9]/30 pb-0.5 font-mono text-xs tracking-widest text-[#F1F0E9] uppercase transition-colors hover:border-[#F4E342] hover:text-[#F4E342]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#F1F0E9]/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#F4E342]">
            DESIGNED WITH CURIOSITY. BUILT WITH CODE.
          </p>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#A2A5B3]">
            © 2026 ALMAS MANDLIK. ALL RIGHTS RESERVED.
          </p>
        </footer>
      </div>
    </section>
  );
};
