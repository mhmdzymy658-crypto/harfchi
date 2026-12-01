import React from 'react';

interface SparkleBurstProps {
  active: boolean;
  tone?: 'gold' | 'emerald' | 'violet';
}

export const SparkleBurst: React.FC<SparkleBurstProps> = ({
  active,
  tone = 'gold',
}) => {
  if (!active) return null;

  const color =
    tone === 'emerald'
      ? '#34D399'
      : tone === 'violet'
      ? '#A78BFA'
      : '#FBBF24';

  const particles = [
    { angle: 0, dist: 56, size: 10 },
    { angle: 45, dist: 64, size: 8 },
    { angle: 90, dist: 54, size: 11 },
    { angle: 135, dist: 62, size: 8 },
    { angle: 180, dist: 58, size: 10 },
    { angle: 225, dist: 60, size: 9 },
    { angle: 270, dist: 54, size: 10 },
    { angle: 315, dist: 64, size: 8 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible"
    >
      {particles.map((p, idx) => {
        const rad = (p.angle * Math.PI) / 180;
        const tx = Math.round(Math.cos(rad) * p.dist);
        const ty = Math.round(Math.sin(rad) * p.dist);
        return (
          <span
            key={idx}
            style={
              {
                '--tx': `${tx}px`,
                '--ty': `${ty}px`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: color,
              } as React.CSSProperties
            }
            className="absolute rounded-full animate-sparkle-pop shadow-[0_0_10px_currentColor]"
          />
        );
      })}
    </div>
  );
};
