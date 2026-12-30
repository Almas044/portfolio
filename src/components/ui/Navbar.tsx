import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolio';

export const Navbar: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F1F0E9]/10 bg-[#080A12]/88 py-3.5 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Minimal Editorial Masthead */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-baseline gap-2.5"
        >
          <span className="font-heading text-sm font-bold tracking-tight text-[#F1F0E9] transition-colors group-hover:text-[#F4E342] sm:text-base">
            {PROFILE.handle}
          </span>
          <span className="hidden font-mono text-[11px] text-[#A2A5B3] sm:inline">
            / Almas Mandlik
          </span>
        </a>

        {/* Clean Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.filter((item) => item.id !== 'hero' && item.id !== 'connect').map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  isActive ? 'text-[#F4E342]' : 'text-[#A2A5B3] hover:text-[#F1F0E9]'
                }`}
              >
                <span className="mr-1 opacity-45">{item.code}</span>
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#F4E342]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Editorial Action */}
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] tracking-wider text-[#A2A5B3] xl:inline">
            HYD · IN
          </span>

          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('connect');
            }}
            className="hidden items-center gap-1 border-b border-[#F4E342]/70 pb-0.5 font-mono text-xs tracking-wider text-[#F1F0E9] transition-colors hover:border-[#F4E342] hover:text-[#F4E342] sm:inline-flex"
          >
            <span>CONNECT</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#F4E342]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F1F0E9]/20 text-[#F1F0E9] transition-colors hover:border-[#F4E342] hover:text-[#F4E342] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="border-b border-[#F1F0E9]/10 bg-[#080A12]/98 px-6 pt-4 pb-8 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="divide-y divide-[#F1F0E9]/10">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3 font-mono text-xs tracking-widest uppercase transition-colors ${
                      isActive ? 'text-[#F4E342]' : 'text-[#F1F0E9]/80 hover:text-[#F4E342]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[#A2A5B3]">{item.code}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
