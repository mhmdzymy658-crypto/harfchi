import React from 'react';
import { Plus } from 'lucide-react';
import { toPersianDigits } from '../../utils/persian';
import { soundEngine } from '../../utils/sound';

interface CoinBadgeProps {
  coins: number;
  onClick?: () => void;
}

export const CoinBadge: React.FC<CoinBadgeProps> = ({ coins, onClick }) => {
  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.playClick();
        onClick?.();
      }}
      aria-label="فروشگاه سکه"
      className="group relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-[#452410] to-[#2C1508] px-3 py-1.5 border-2 border-amber-400/80 shadow-[0_4px_12px_rgba(69,36,16,0.28)] cursor-pointer transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 text-white shadow-inner group-hover:scale-105 transition-transform">
        <Plus className="h-3.5 w-3.5 stroke-[3]" />
      </span>

      <span className="font-extrabold text-amber-100 text-sm sm:text-base tabular-nums tracking-tight">
        {toPersianDigits(coins)}
      </span>

      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 border border-amber-200 shadow-sm text-[11px] font-black text-amber-950">
        س
      </span>
    </button>
  );
};
