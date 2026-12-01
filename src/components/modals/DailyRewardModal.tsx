import React from 'react';
import { Check, Coins, Gift } from 'lucide-react';
import { DAILY_LOGIN_REWARDS } from '../../data/missionsAndAchievements';
import { toPersianDigits } from '../../utils/persian';
import { soundEngine } from '../../utils/sound';
import { Button3D } from '../common/Button3D';
import { ModalShell } from './ModalShell';

interface DailyRewardModalProps {
  open: boolean;
  onClose: () => void;
  loginStreak: number;
  canClaim: boolean;
  onClaim: () => void;
}

export const DailyRewardModal: React.FC<DailyRewardModalProps> = ({
  open,
  onClose,
  loginStreak,
  canClaim,
  onClaim,
}) => {
  // Determine which day in 1..7 cycle is active
  const currentDayIndex = canClaim
    ? (loginStreak % 7) + 1
    : loginStreak === 0
    ? 1
    : ((loginStreak - 1) % 7) + 1;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="پاداش ورود روزانه"
      subtitle="هر روز سر بزنید و سکه‌های بیشتری دریافت کنید"
    >
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
        {DAILY_LOGIN_REWARDS.map((item) => {
          const isCompleted = canClaim
            ? item.day < currentDayIndex
            : item.day <= currentDayIndex;
          const isToday = canClaim && item.day === currentDayIndex;
          const isGrand = item.day === 7;

          return (
            <div
              key={item.day}
              className={`relative rounded-2xl p-3 border-2 flex flex-col items-center text-center transition-all ${
                isGrand ? 'col-span-3 sm:col-span-4 flex-row justify-between px-5' : ''
              } ${
                isToday
                  ? 'bg-gradient-to-b from-amber-100 to-amber-200 border-amber-500 shadow-md ring-2 ring-amber-400'
                  : isCompleted
                  ? 'bg-emerald-50 border-emerald-300 opacity-85'
                  : 'bg-white/80 border-amber-200'
              }`}
            >
              <div className="flex flex-col items-center">
                <span className="text-xs font-extrabold text-[#5C3A21]">
                  {item.label}
                </span>
                {isGrand && (
                  <span className="text-[11px] font-bold text-amber-800 mt-0.5">
                    پاداش ویژه هفتگی
                  </span>
                )}
              </div>

              <div
                className={`my-2 w-10 h-10 rounded-full flex items-center justify-center ${
                  isCompleted
                    ? 'bg-emerald-500 text-white'
                    : isToday
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : (
                  <Gift className="w-5 h-5" />
                )}
              </div>

              <div className="flex items-center gap-1 font-black text-sm text-amber-900 tabular-nums">
                <Coins className="w-4 h-4 text-amber-600" />
                <span>{toPersianDigits(item.coins)}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2">
        {canClaim ? (
          <Button3D
            variant="emerald"
            size="lg"
            className="w-full"
            onClick={() => {
              soundEngine.playCoinClaim();
              onClaim();
            }}
          >
            <Gift className="w-5 h-5" />
            <span>دریافت جایزه امروز</span>
          </Button3D>
        ) : (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 py-3 px-4 text-center text-sm font-bold text-emerald-800">
            جایزه امروز دریافت شده است! فردا برای جایزه بعدی برگردید.
          </div>
        )}
      </div>
    </ModalShell>
  );
};
