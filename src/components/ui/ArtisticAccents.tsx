import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

interface StarburstProps {
  className?: string;
  size?: number;
  color?: string;
  rotateDuration?: number;
  points?: 8 | 10;
  animateSlow?: boolean;
}

export const Starburst: React.FC<StarburstProps> = ({
  className = '',
  size = 56,
  color = '#F4E342',
  rotateDuration = 42,
  points = 8,
  animateSlow = false,
}) => {
  const prefersReduced = useReducedMotion();

  const path8 =
    'M50 3 L58 31 L84 14 L67 41 L97 48 L67 57 L86 84 L57 68 L50 97 L42 68 L14 85 L31 58 L3 50 L31 41 L14 15 L42 31 Z';
  const path10 =
    'M50 2 L57 29 L78 10 L66 36 L95 29 L72 48 L98 61 L69 62 L85 88 L58 72 L52 98 L43 72 L19 90 L32 63 L3 63 L28 49 L6 30 L34 37 L21 11 L43 29 Z';

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      animate={animateSlow && !prefersReduced ? { rotate: 360 } : undefined}
      transition={
        animateSlow && !prefersReduced
          ? { duration: rotateDuration, repeat: Infinity, ease: 'linear' }
          : undefined
      }
    >
      <path d={points === 10 ? path10 : path8} fill={color} />
    </motion.svg>
  );
};

interface AnimatedScribbleProps {
  d: string;
  viewBox?: string;
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  delay?: number;
  duration?: number;
  triggerOnMount?: boolean;
}

export const AnimatedScribble: React.FC<AnimatedScribbleProps> = ({
  d,
  viewBox = '0 0 240 60',
  className = '',
  stroke = '#F4E342',
  strokeWidth = 2.75,
  delay = 0.2,
  duration = 1.0,
  triggerOnMount = false,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <svg viewBox={viewBox} fill="none" aria-hidden="true" className={className}>
        <path
          d={d}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox={viewBox} fill="none" aria-hidden="true" className={className}>
      <motion.path
        d={d}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        {...(triggerOnMount
          ? { animate: { pathLength: 1, opacity: 1 } }
          : {
              whileInView: { pathLength: 1, opacity: 1 },
              viewport: { once: true, amount: 0.4 },
            })}
        transition={{
          pathLength: { duration, delay, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2, delay },
        }}
      />
    </svg>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  className?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  href,
  onClick,
  target,
  rel,
  className = '',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};
