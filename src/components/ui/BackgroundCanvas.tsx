import React from 'react';

export const BackgroundCanvas: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Primary dark obsidian canvas with a restrained midnight-cobalt directional wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 18% 12%, rgba(38, 61, 168, 0.22) 0%, transparent 65%), radial-gradient(ellipse 60% 45% at 85% 80%, rgba(16, 22, 51, 0.55) 0%, transparent 70%), #080A12',
        }}
      />

      {/* Restrained editorial film grain */}
      <div className="film-grain absolute inset-0 opacity-30 mix-blend-soft-light" />
    </div>
  );
};
