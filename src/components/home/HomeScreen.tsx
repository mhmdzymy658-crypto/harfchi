import React from 'react';
import {
  Compass,
  Gift,
  Map as MapIcon,
  Play,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { IRAN_CITIES, getCityByLevel } from '../../data/cities';
import { TOTAL_CURATED_LEVELS } from '../../data/levels';
import { PlayerProgress } from '../../types/game';
import { toPersianDigits } from '../../utils/persian';
import { Button3D } from '../common/Button3D';
import { CityCharacterPortrait } from '../common/CityCharacterPortrait';
import { CoinBadge } from '../common/CoinBadge';
import { HarfchiLogo } from '../common/HarfchiLogo';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface HomeScreenProps {
  progress: PlayerProgress;
  canClaimDailyLogin: boolean;
  onStartPlay: () => void;
  onOpenLevelMap: () => void;
  onOpenIranMap: () => void;
  onOpenMissions: () => void;
  onOpenDailyReward: () => void;
  onOpenShop: () => void;
  onOpenStats: () => void;
  onOpenSettings: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  canClaimDailyLogin,
  onStartPlay,
  onOpenLevelMap,
  onOpenIranMap,
  onOpenMissions,
  onOpenDailyReward,
  onOpenShop,
  onOpenStats,
  onOpenSettings,
}) => {
  const activeLevel = Math.min(progress.currentLevelId, progress.maxUnlockedLevelId);
  const currentCity = getCityByLevel(activeLevel);
  const totalStars = Object.values(progress.completedLevels).reduce(
    (sum, s) => sum + s,
    0
  );
  const completedCount = Object.keys(progress.completedLevels).length;
  const cityProgress = Math.min(
    20,
    Math.max(0, activeLevel - currentCity.startLevel)
  );
  const hasSavedGame = completedCount > 0 || !!progress.activeLevelState[activeLevel];

  return (
    <div className="relative flex flex-col justify-between min-h-[100dvh] w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button3D
            variant="cream"
            size="icon"
            onClick={onOpenSettings}
            aria-label="تنظیمات"
            title="تنظیمات"
          >
            <Settings className="w-5 h-5" />
          </Button3D>
          <PWAInstallButton compact />
        </div>

        <CoinBadge coins={progress.coins} onClick={onOpenShop} />
      </header>

      {/* Main Hero Area */}
      <main className="flex-1 flex flex-col items-center justify-center my-3 space-y-5">
        <HarfchiLogo size="lg" />

        {/* Current Journey Card with City Character + Souvenir */}
        <div className="w-full max-w-md rounded-[28px] bg-gradient-to-b from-[#FFFDF7]/95 to-[#F8E7C2]/95 border-[3px] border-amber-400 p-4 sm:p-5 shadow-[0_14px_34px_rgba(120,53,15,0.16)] space-y-4">
          <div className="flex items-center justify-between gap-3">
            {/* Arched Character Portrait */}
            <div className="relative shrink-0">
              <div className="rounded-t-[64px] rounded-b-2xl border-[3px] border-amber-400 bg-white shadow-md overflow-hidden">
                <CityCharacterPortrait cityId={currentCity.id} size="hero" />
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-gradient-to-b from-[#5C3116] to-[#3B1E0B] border border-amber-400 text-[10px] font-extrabold text-amber-100 shadow">
                {toPersianDigits(IRAN_CITIES.length)} شهر ایران
              </span>
            </div>

            <div className="flex-1 min-w-0 text-right space-y-1.5">
              <div className="text-xs font-bold text-[#78350F]">
                مقصد فعلی · {currentCity.characterName}
              </div>
              <h2 className="font-display text-2xl text-[#451A03] leading-tight">
                {currentCity.title}
              </h2>
              <p className="text-xs text-[#6B4423] leading-snug">
                {currentCity.subtitle}
              </p>
              <div className="rounded-xl bg-amber-100/90 border border-amber-300 px-2.5 py-1 text-[11px] font-bold text-[#451A03] leading-snug">
                «{currentCity.dialogues[0]}»
              </div>
              <div className="text-xs font-extrabold text-rose-700 pt-0.5">
                سوغات: {currentCity.souvenir}
              </div>
            </div>
          </div>

          {/* City Progress Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs font-bold text-[#6B4423]">
              <span>پیشرفت در {currentCity.name}</span>
              <span className="tabular-nums">
                {toPersianDigits(cityProgress)} از ۲۰ مرحله
              </span>
            </div>
            <div className="h-3 rounded-full bg-amber-100 border border-amber-300 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-teal-500 transition-all duration-300"
                style={{ width: `${Math.max(6, (cityProgress / 20) * 100)}%` }}
              />
            </div>
          </div>

          {/* Primary Play CTA */}
          <Button3D
            variant="emerald"
            size="lg"
            className="w-full text-lg py-4"
            onClick={onStartPlay}
          >
            <Play className="w-5 h-5 fill-current" />
            <span>
              {hasSavedGame
                ? `ادامه بازی · مرحله ${toPersianDigits(activeLevel)}`
                : `شروع مرحله ${toPersianDigits(activeLevel)}`}
            </span>
          </Button3D>

          {/* Compact inline metadata summary */}
          <div className="flex items-center justify-center gap-3 text-xs font-bold text-[#6B4423]">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {toPersianDigits(totalStars)} ستاره
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              بهترین امتیاز: {toPersianDigits(progress.bestScore)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {toPersianDigits(TOTAL_CURATED_LEVELS)}+ مرحله
            </span>
          </div>
        </div>

        {/* Action Grid */}
        <div className="w-full max-w-md grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          <Button3D
            variant="sky"
            size="md"
            className="w-full flex-col py-3 h-auto"
            onClick={onOpenLevelMap}
          >
            <MapIcon className="w-5 h-5" />
            <span>نقشه مراحل</span>
          </Button3D>

          <Button3D
            variant="amber"
            size="md"
            className="w-full flex-col py-3 h-auto"
            onClick={onOpenIranMap}
          >
            <Compass className="w-5 h-5" />
            <span>سفر به ایران</span>
          </Button3D>

          <Button3D
            variant="violet"
            size="md"
            className="w-full flex-col py-3 h-auto"
            onClick={onOpenMissions}
          >
            <Target className="w-5 h-5" />
            <span>مأموریت‌ها</span>
          </Button3D>

          <Button3D
            variant={canClaimDailyLogin ? 'rose' : 'cream'}
            size="md"
            className="w-full flex-col py-3 h-auto relative"
            onClick={onOpenDailyReward}
          >
            <Gift className="w-5 h-5" />
            <span>
              {canClaimDailyLogin ? 'جایزه روزانه!' : 'جوایز روزانه'}
            </span>
          </Button3D>

          <Button3D
            variant="cream"
            size="md"
            className="w-full flex-col py-3 h-auto"
            onClick={onOpenShop}
          >
            <ShoppingBag className="w-5 h-5 text-amber-700" />
            <span>فروشگاه و راهنما</span>
          </Button3D>

          <Button3D
            variant="cream"
            size="md"
            className="w-full flex-col py-3 h-auto"
            onClick={onOpenStats}
          >
            <Trophy className="w-5 h-5 text-amber-600" />
            <span>آمار و نشان‌ها</span>
          </Button3D>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="text-center text-[11px] font-bold text-[#78350F]/70 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
        <span>حرفچی · کلمه‌سازی فارسی آنلاین و آفلاین</span>
      </footer>
    </div>
  );
};
