import React from 'react';

interface HarfchiLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export const HarfchiLogo: React.FC<HarfchiLogoProps> = ({ size = 'lg' }) => {
  const iconDim = size === 'lg' ? 'w-20 h-20' : size === 'md' ? 'w-14 h-14' : 'w-10 h-10';
  const titleSize =
    size === 'lg'
      ? 'text-4xl sm:text-5xl'
      : size === 'md'
      ? 'text-2xl sm:text-3xl'
      : 'text-xl';

  return (
    <div className="flex flex-col items-center select-none">
      <div className="relative flex items-center gap-3">
        {/* Custom Harfchi Emblem: interlocked golden-cream tile + turquoise medallion */}
        <div className={`relative ${iconDim} shrink-0 drop-shadow-md`}>
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <defs>
              <linearGradient id="harfchiGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#92400E" />
              </linearGradient>
              <linearGradient id="harfchiTeal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2DD4BF" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
              <linearGradient id="harfchiCream" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF7" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>
            {/* Outer Octagram Persian Star */}
            <rect
              x="16"
              y="16"
              width="88"
              height="88"
              rx="22"
              fill="url(#harfchiGold)"
              stroke="#FEF3C7"
              strokeWidth="3"
            />
            <rect
              x="16"
              y="16"
              width="88"
              height="88"
              rx="22"
              fill="url(#harfchiGold)"
              stroke="#FEF3C7"
              strokeWidth="2.5"
              transform="rotate(45 60 60)"
              opacity="0.88"
            />
            {/* Turquoise Medallion */}
            <circle
              cx="60"
              cy="60"
              r="37"
              fill="url(#harfchiTeal)"
              stroke="#FFFBEB"
              strokeWidth="3"
            />
            {/* Elevated Cream Letter Tile */}
            <rect
              x="36"
              y="36"
              width="48"
              height="48"
              rx="12"
              fill="url(#harfchiCream)"
              stroke="#B45309"
              strokeWidth="2.5"
            />
            {/* Stylized Letter ح */}
            <text
              x="60"
              y="72"
              textAnchor="middle"
              fill="#78350F"
              fontSize="38"
              fontWeight="900"
              fontFamily="Lalezar, Vazirmatn, sans-serif"
            >
              ح
            </text>
          </svg>
        </div>

        <div className="flex flex-col items-start">
          <h1
            className={`font-display ${titleSize} leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#92400E] via-[#B45309] to-[#451A03] drop-shadow-[0_2px_0_rgba(255,255,255,0.85)]`}
          >
            حرفچی
          </h1>
          {size === 'lg' && (
            <span className="mt-1 text-xs sm:text-sm font-bold text-[#78350F]/80">
              سفر واژه‌ها در شهرهای ایران
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
