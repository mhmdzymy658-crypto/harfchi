import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Crown,
  Flame,
  Gem,
  Map as MapIcon,
  Star,
  Trophy,
} from 'lucide-react';
import { getCityByLevel } from '../../data/cities';
import { ACHIEVEMENTS } from '../../data/missionsAndAchievements';
import { PlayerProgress } from '../../types/game';
import { toPersianDigits } from '../../utils/persian';
import { ModalShell } from './ModalShell';

interface StatsAndBadgesModalProps {
  open: boolean;
  onClose: () => void;
  progress: PlayerProgress;
}

function BadgeIcon({ name }: { name: string }) {
  switch (name) {
    case 'compass':
      return <Compass className="w-5 h-5" />;
    case 'map':
      return <MapIcon className="w-5 h-5" />;
    case 'book':
      return <BookOpen className="w-5 h-5" />;
    case 'gem':
      return <Gem className="w-5 h-5" />;
    case 'star':
      return <Star className="w-5 h-5" />;
    case 'trophy':
      return <Trophy className="w-5 h-5" />;
    case 'crown':
      return <Crown className="w-5 h-5" />;
    default:
      return <Award className="w-5 h-5" />;
  }
}

export const StatsAndBadgesModal: React.FC<StatsAndBadgesModalProps> = ({
  open,
  onClose,
  progress,
}) => {
  const totalStars = Object.values(progress.completedLevels).reduce(
    (sum, s) => sum + s,
    0
  );
  const completedCount = Object.keys(progress.completedLevels).length;
  const currentCity = getCityByLevel(progress.maxUnlockedLevelId);

  const stats = [
    { label: 'بهترین امتیاز', value: toPersianDigits(progress.bestScore) },
    { label: 'مراحل تکمیل‌شده', value: toPersianDigits(completedCount) },
    { label: 'مجموع ستاره‌ها', value: toPersianDigits(totalStars) },
    { label: 'کلمات پیداشده', value: toPersianDigits(progress.totalWordsFound) },
    { label: 'کلمات اضافه', value: toPersianDigits(progress.totalBonusWordsFound) },
    { label: 'بهترین زنجیره', value: toPersianDigits(progress.bestCombo) },
  ];

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="آمار و نشان‌های افتخار"
      subtitle={`شهر فعلی: ${currentCity.name} · روزهای متوالی: ${toPersianDigits(
        progress.loginStreak
      )}`}
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3 text-center"
          >
            <div className="text-xl font-black text-[#451A03] tabular-nums">
              {s.value}
            </div>
            <div className="text-xs font-bold text-[#78350F] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="pt-2 space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-extrabold text-sm text-[#4A2C16] flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-600" />
            <span>نشان‌های افتخار</span>
          </h3>
          <span className="text-xs font-bold text-[#78350F] tabular-nums">
            {toPersianDigits(progress.unlockedAchievements.length)} از{' '}
            {toPersianDigits(ACHIEVEMENTS.length)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ACHIEVEMENTS.map((badge) => {
            const isUnlocked = progress.unlockedAchievements.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-3 border-2 flex items-center gap-3 transition-all ${
                  isUnlocked
                    ? 'bg-gradient-to-l from-amber-50 to-white border-amber-400 shadow-sm'
                    : 'bg-amber-50/40 border-amber-200/70 opacity-65'
                }`}
              >
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-sm"
                  style={{
                    backgroundColor: isUnlocked ? badge.color : '#A8A29E',
                  }}
                >
                  <BadgeIcon name={badge.icon} />
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[#3B2314] truncate">
                    {badge.title}
                  </div>
                  <div className="text-xs text-[#6B4423] leading-snug mt-0.5">
                    {badge.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModalShell>
  );
};
