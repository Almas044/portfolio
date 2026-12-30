import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMouseMove = (e: MouseEvent) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"]') as HTMLElement | null;
      setIsPointer(Boolean(interactive));
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`rounded-full transition-all duration-150 ${
            isPointer ? 'h-1.5 w-1.5 bg-[#F4E342]' : 'h-1.5 w-1.5 bg-[#F1F0E9]'
          }`}
        />
      </motion.div>

      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`rounded-full border transition-all duration-200 ${
            isPointer
              ? 'h-9 w-9 border-[#F4E342]/80 bg-[#F4E342]/8'
              : 'h-6 w-6 border-[#F1F0E9]/35 bg-transparent'
          }`}
        />
      </motion.div>
    </div>
  );
};
