import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Code2, Layout, Server, BrainCircuit, Database } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  aiml: BrainCircuit,
  tools: Database,
};

export const ToolkitSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="toolkit" className="relative bg-[#080A12] px-5 py-24 sm:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              02 / TECHNICAL ARSENAL
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              MY TECHNICAL{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">toolkit.</span>
            </h2>
          </div>

          <p className="max-w-md font-body text-sm leading-relaxed text-[#A2A5B3]">
            Languages, frameworks, and tools I&apos;ve worked with across coursework, virtual
            internships, hackathons, and applied ML prototypes.
          </p>
        </div>

        {/* Minimal Underlined Tab Selector */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#F1F0E9]/12 pb-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`relative pb-2 font-mono text-xs tracking-wider uppercase transition-colors ${
              activeCategory === 'all'
                ? 'text-[#F4E342]'
                : 'text-[#A2A5B3] hover:text-[#F1F0E9]'
            }`}
          >
            All
            {activeCategory === 'all' && (
              <motion.span
                layoutId="toolkit-tab-line"
                className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#F4E342]"
              />
            )}
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative pb-2 font-mono text-xs tracking-wider uppercase transition-colors ${
                  isSelected ? 'text-[#F4E342]' : 'text-[#A2A5B3] hover:text-[#F1F0E9]'
                }`}
              >
                {category.label}
                {isSelected && (
                  <motion.span
                    layoutId="toolkit-tab-line"
                    className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#F4E342]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Spec-Sheet Rows */}
        <div className="divide-y divide-[#F1F0E9]/10 border-b border-[#F1F0E9]/10">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
                  animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 gap-8 py-9 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Left: Category Identity */}
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#F4E342]" />
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#A2A5B3]">
                        {category.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-[#F1F0E9]">
                      {category.label}
                    </h3>
                    <p className="mt-2 max-w-sm font-body text-sm leading-relaxed text-[#A2A5B3]">
                      {category.description}
                    </p>
                  </div>

                  {/* Right: Clean Typographic Spec Items */}
                  <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                    {category.items.map((skill) => (
                      <div
                        key={`${category.id}-${skill.name}`}
                        className="group border-l border-[#F1F0E9]/15 pl-4 transition-colors hover:border-[#F4E342]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading text-base font-semibold text-[#F1F0E9] transition-colors group-hover:text-[#F4E342]">
                            {skill.name}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] leading-snug text-[#A2A5B3]">
                          {skill.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
