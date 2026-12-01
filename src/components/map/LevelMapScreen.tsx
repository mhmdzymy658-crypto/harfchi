import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, Lock, Star } from 'lucide-react';
import { IRAN_CITIES, getCityByLevel } from '../../data/cities';
import { PlayerProgress } from '../../types/game';
import { toPersianDigits } from '../../utils/persian';
import { Button3D } from '../common/Button3D';
import { CityCharacterPortrait } from '../common/CityCharacterPortrait';
import { CoinBadge } from '../common/CoinBadge';

interface LevelMapScreenProps {
  progress: PlayerProgress;
  initialCityId?: number;
  onSelectLevel: (levelId: number) => void;
  onGoHome: () => void;
  onOpenIranMap: () => void;
  onOpenShop: () => void;
}

export const LevelMapScreen: React.FC<LevelMapScreenProps> = ({
  progress,
  initialCityId,
  onSelectLevel,
  onGoHome,
  onOpenIranMap,
  onOpenShop,
}) => {
  const defaultCity = initialCityId
    ? IRAN_CITIES.find((c) => c.id === initialCityId) ??
      getCityByLevel(progress.maxUnlockedLevelId)
    : getCityByLevel(progress.currentLevelId);

  const [selectedCityId, setSelectedCityId] = useState(defaultCity.id);
  const city = useMemo(
    () => IRAN_CITIES.find((c) => c.id === selectedCityId) ?? IRAN_CITIES[0],
    [selectedCityId]
  );

  const levelIds = useMemo(() => {
    const arr: number[] = [];
    for (let id = city.startLevel; id <= city.endLevel; id++) {
      arr.push(id);
    }
    return arr;
  }, [city]);

  // Winding S-curve offsets for classic Amirza-style stepped path
  const offsets = [0, 34, 52, 34, 0, -34, -52, -34];

  return (
    <div className="relative flex flex-col min-h-[100dvh] w-full max-w-2xl mx-auto px-3 sm:px-5 py-4">
      {/* Header */}
      <header className="flex items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-2">
          <Button3D
            variant="cream"
            size="icon"
            onClick={onGoHome}
            aria-label="بازگشت به خانه"
          >
            <ArrowRight className="w-5 h-5" />
          </Button3D>
          <Button3D
            variant="amber"
            size="sm"
            onClick={onOpenIranMap}
          >
            <Compass className="w-4 h-4" />
            <span>نقشه ایران</span>
          </Button3D>
        </div>

        <CoinBadge coins={progress.coins} onClick={onOpenShop} />
      </header>

      {/* City Banner + Selector */}
      <div className="mt-3 rounded-3xl bg-gradient-to-b from-[#FFFDF7]/95 to-[#F7E5C0]/95 border-2 border-amber-400 p-4 shadow-md">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="rounded-2xl border-2 border-amber-400 bg-white overflow-hidden shrink-0 shadow-xs">
              <CityCharacterPortrait
                cityId={city.id}
                locked={progress.maxUnlockedLevelId < city.startLevel}
                size="card"
                className="!w-14 !h-16"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl text-[#451A03] truncate">{city.title}</h2>
              <p className="text-xs text-[#6B4423] mt-0.5 truncate">
                مراحل {toPersianDigits(city.startLevel)} تا{' '}
                {toPersianDigits(city.endLevel)} · سوغات: {city.souvenir}
              </p>
            </div>
          </div>
          <span className="text-xs font-extrabold text-amber-900 bg-amber-200/80 px-3 py-1.5 rounded-xl shrink-0">
            شهر {toPersianDigits(city.id)} از {toPersianDigits(IRAN_CITIES.length)}
          </span>
        </div>

        {/* Horizontal City Tabs */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          {IRAN_CITIES.map((c) => {
            const unlocked = progress.maxUnlockedLevelId >= c.startLevel;
            const active = c.id === city.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCityId(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                  active
                    ? 'bg-amber-500 text-amber-950 border-amber-700 shadow-xs'
                    : unlocked
                    ? 'bg-white text-[#4A2C16] border-amber-300 hover:bg-amber-50'
                    : 'bg-amber-100/50 text-[#8B6B4D] border-amber-200/70'
                }`}
              >
                {!unlocked && '🔒 '}
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Winding Level Path */}
      <div className="flex-1 py-6 flex flex-col items-center space-y-5">
        {levelIds.map((lvlId, idx) => {
          const isUnlocked = lvlId <= progress.maxUnlockedLevelId;
          const stars = progress.completedLevels[lvlId] ?? 0;
          const isCurrent = lvlId === progress.maxUnlockedLevelId;
          const shiftX = offsets[idx % offsets.length];

          return (
            <div
              key={lvlId}
              style={{ transform: `translateX(${shiftX}px)` }}
              className="relative flex flex-col items-center"
            >
              {/* Connecting dashed step line */}
              {idx < levelIds.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute top-14 w-1 h-8 border-r-4 border-dotted border-amber-600/40 pointer-events-none"
                />
              )}

              <button
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(lvlId)}
                className={`w-16 h-14 rounded-2xl flex items-center justify-center font-display text-2xl transition-transform select-none ${
                  isCurrent
                    ? 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-b-4 border-amber-700 text-amber-950 shadow-[0_8px_18px_rgba(245,158,11,0.45)] ring-4 ring-white cursor-pointer active:translate-y-[3px]'
                    : stars > 0
                    ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-b-4 border-emerald-800 text-white shadow-md cursor-pointer active:translate-y-[3px]'
                    : isUnlocked
                    ? 'bg-gradient-to-b from-[#FFFDF7] to-[#F7E3B5] border-b-4 border-[#C89B54] text-[#451A03] shadow-md cursor-pointer active:translate-y-[3px]'
                    : 'bg-[#E7D8BA]/80 border-b-4 border-[#C4B08B] text-[#8B6B4D] cursor-not-allowed opacity-75'
                }`}
              >
                {isUnlocked ? (
                  <span className="tabular-nums">{toPersianDigits(lvlId)}</span>
                ) : (
                  <Lock className="w-5 h-5" />
                )}
              </button>

              {/* Stars row for completed levels */}
              {isUnlocked && (
                <div className="flex items-center gap-0.5 mt-1">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-3.5 h-3.5 ${
                        s <= stars
                          ? 'text-amber-500 fill-amber-400'
                          : 'text-amber-300/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
