import React, { useState } from 'react';
import { ArrowRight, Lock, Play } from 'lucide-react';
import { IRAN_CITIES } from '../../data/cities';
import { TOTAL_CURATED_LEVELS } from '../../data/levels';
import { PlayerProgress } from '../../types/game';
import { toPersianDigits } from '../../utils/persian';
import { soundEngine } from '../../utils/sound';
import { Button3D } from '../common/Button3D';
import { CityCharacterPortrait } from '../common/CityCharacterPortrait';
import { CoinBadge } from '../common/CoinBadge';

interface IranMapScreenProps {
  progress: PlayerProgress;
  onGoHome: () => void;
  onOpenShop: () => void;
  onOpenCityLevels: (cityId: number) => void;
}

export const IranMapScreen: React.FC<IranMapScreenProps> = ({
  progress,
  onGoHome,
  onOpenShop,
  onOpenCityLevels,
}) => {
  const unlockedCitiesCount = IRAN_CITIES.filter(
    (c) => progress.maxUnlockedLevelId >= c.startLevel
  ).length;
  const remainingCitiesCount = IRAN_CITIES.length - unlockedCitiesCount;

  const activeCity =
    IRAN_CITIES.find(
      (c) =>
        progress.maxUnlockedLevelId >= c.startLevel &&
        progress.maxUnlockedLevelId <= c.endLevel
    ) ?? IRAN_CITIES[0];

  const [selectedCityId, setSelectedCityId] = useState(activeCity.id);
  const selectedCity =
    IRAN_CITIES.find((c) => c.id === selectedCityId) ?? IRAN_CITIES[0];
  const isSelectedUnlocked =
    progress.maxUnlockedLevelId >= selectedCity.startLevel;

  const journeyPercent = Math.min(
    100,
    Math.round((progress.maxUnlockedLevelId / TOTAL_CURATED_LEVELS) * 100)
  );

  return (
    <div className="relative flex flex-col justify-between min-h-[100dvh] w-full overflow-hidden">
      {/* Atmospheric scenic sky & Persian architecture backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#23395B] via-[#3A5A78] to-[#1E3246]"
      >
        <img
          src="./assets/aistudio/image-1796065989077_9562263c.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E3557]/80 via-[#25425C]/55 to-[#1A293B]/85" />
      </div>

      <div className="relative z-10 flex flex-col justify-between min-h-[100dvh] w-full max-w-2xl mx-auto px-3 sm:px-5 py-3.5 sm:py-5">
        {/* Top HUD */}
        <header className="flex items-center justify-between gap-2">
          <CoinBadge coins={progress.coins} onClick={onOpenShop} />
          <Button3D
            variant="sky"
            size="icon"
            onClick={onGoHome}
            aria-label="بازگشت به خانه"
          >
            <ArrowRight className="w-5 h-5" />
          </Button3D>
        </header>

        {/* Title & Journey Progress */}
        <div className="text-center mt-1 space-y-2.5">
          <h1 className="font-display text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FDE047] via-[#FBBF24] to-[#D97706] drop-shadow-[0_3px_0_rgba(69,26,3,0.75)]">
            سفر به ایران
          </h1>

          {/* City Counters */}
          <div className="flex items-center justify-center gap-2.5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-600 border border-emerald-400 text-white text-xs font-extrabold shadow-sm tabular-nums">
              {toPersianDigits(unlockedCitiesCount)} شهر باز
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-rose-600 border border-rose-400 text-white text-xs font-extrabold shadow-sm tabular-nums">
              {toPersianDigits(remainingCitiesCount)} شهر مونده
            </span>
          </div>

          {/* Journey Progress Bar */}
          <div className="max-w-md mx-auto space-y-1 px-2">
            <div className="h-3 rounded-full bg-[#1B120C]/75 border border-amber-400/70 overflow-hidden p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-l from-amber-300 via-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.max(4, journeyPercent)}%` }}
              />
            </div>
            <div className="text-xs font-bold text-amber-100/90 tabular-nums">
              مرحله {toPersianDigits(progress.maxUnlockedLevelId)} از{' '}
              {toPersianDigits(TOTAL_CURATED_LEVELS)}
            </div>
          </div>
        </div>

        {/* Interactive Graphic Map of Iran */}
        <main className="flex-1 flex items-center justify-center my-2">
          <div className="relative w-full max-w-[430px] aspect-[10/9]">
            <svg
              viewBox="0 0 400 360"
              className="w-full h-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]"
            >
              <defs>
                <linearGradient id="iranLand" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4D2" />
                  <stop offset="55%" stopColor="#FBE2A2" />
                  <stop offset="100%" stopColor="#F3CA7A" />
                </linearGradient>
                <linearGradient id="iranSea" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.15" />
                </linearGradient>
              </defs>

              {/* Subtle Caspian Sea & Persian Gulf Water Accents */}
              <ellipse cx="176" cy="54" rx="70" ry="26" fill="url(#iranSea)" />
              <path
                d="M115,248 Q185,322 285,328 Q240,348 160,334 Q110,305 115,248 Z"
                fill="url(#iranSea)"
              />

              {/* Authentic Geographic Silhouette of Iran */}
              <path
                d="M36,36 L54,28 L76,34 L94,26 L112,48 L118,68 L138,88 L172,96 L210,94 L234,82 L242,68 L276,72 L318,76 L352,96 L366,118 L354,154 L356,198 L372,248 L378,286 L366,314 L326,318 L286,310 L260,296 L244,306 L224,316 L198,308 L168,288 L144,262 L126,238 L108,228 L94,224 L84,196 L72,166 L62,138 L46,110 L34,76 Z"
                fill="url(#iranLand)"
                stroke="#B45309"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />

              {/* Inner warm map border highlight */}
              <path
                d="M40,39 L55,32 L76,38 L93,31 L109,50 L115,70 L136,91 L172,99 L211,97 L236,85 L245,72 L276,76 L316,80 L349,99 L361,119 L350,154 L352,198 L368,247 L373,285 L363,310 L326,314 L287,306 L260,291 L243,302 L224,311 L199,304 L170,285 L146,259 L128,235 L109,224 L97,221 L88,195 L76,165 L66,136 L50,108 L38,75 Z"
                fill="none"
                stroke="#FEF3C7"
                strokeWidth="1.5"
                strokeLinejoin="round"
                opacity="0.7"
              />

              {/* Dashed Travel Route Connecting Cities */}
              <polyline
                points={IRAN_CITIES.map((c) => `${c.mapX * 4},${c.mapY * 3.6}`).join(' ')}
                fill="none"
                stroke="#B45309"
                strokeOpacity="0.38"
                strokeWidth="2.2"
                strokeDasharray="4 4"
              />
            </svg>

            {/* City Pins: Character Portrait when Unlocked, Lock Icon when Locked */}
            {IRAN_CITIES.map((city) => {
              const unlocked = progress.maxUnlockedLevelId >= city.startLevel;
              const isCurrent = city.id === activeCity.id;
              const isSelected = city.id === selectedCity.id;

              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedCityId(city.id);
                  }}
                  style={{
                    left: `${city.mapX}%`,
                    top: `${city.mapY}%`,
                  }}
                  title={city.name}
                  aria-label={city.name}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-transform cursor-pointer shadow-lg overflow-hidden ${
                    unlocked
                      ? 'w-11 h-11 sm:w-12 sm:h-12 border-[3px] border-amber-300 bg-amber-100'
                      : 'w-8 h-8 sm:w-9 sm:h-9 border-2 border-white bg-slate-500/90 text-white'
                  } ${
                    isSelected
                      ? 'scale-125 z-30 ring-4 ring-amber-400'
                      : isCurrent
                      ? 'scale-110 z-20 ring-2 ring-emerald-400'
                      : 'hover:scale-110 z-10'
                  }`}
                >
                  {unlocked ? (
                    <CityCharacterPortrait cityId={city.id} size="pin" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                </button>
              );
            })}
          </div>
        </main>

        {/* Bottom Selected City Card with Character + Souvenir */}
        <footer className="rounded-[26px] bg-gradient-to-b from-[#FFFDF7] to-[#F9E7C2] border-[3px] border-amber-400 p-3 sm:p-4 shadow-[0_14px_30px_rgba(0,0,0,0.35)] flex items-center justify-between gap-3">
          {/* Play / Locked Button */}
          <div className="shrink-0">
            {isSelectedUnlocked ? (
              <Button3D
                variant="emerald"
                size="icon"
                className="w-13 h-13 rounded-2xl"
                onClick={() => onOpenCityLevels(selectedCity.id)}
                aria-label={`ورود به ${selectedCity.name}`}
              >
                <Play className="w-6 h-6 fill-current" />
              </Button3D>
            ) : (
              <button
                type="button"
                onClick={() => onOpenCityLevels(selectedCity.id)}
                className="w-13 h-13 rounded-2xl bg-slate-500/80 border-b-4 border-slate-700 text-white flex flex-col items-center justify-center cursor-pointer active:translate-y-[2px]"
                aria-label={`شهر ${selectedCity.name} قفل است`}
                title={`باز شدن در مرحله ${toPersianDigits(selectedCity.startLevel)}`}
              >
                <Lock className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* City Info, Outfit & Souvenir */}
          <div className="flex-1 min-w-0 text-right">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl sm:text-2xl text-[#451A03] truncate">
                {selectedCity.name}
              </h2>
              <span className="text-[11px] font-extrabold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-lg shrink-0 tabular-nums">
                {isSelectedUnlocked
                  ? `مرحله ${toPersianDigits(selectedCity.startLevel)} تا ${toPersianDigits(
                      selectedCity.endLevel
                    )}`
                  : `قفل · مرحله ${toPersianDigits(selectedCity.startLevel)}`}
              </span>
            </div>
            <p className="text-xs font-bold text-[#6B4423] mt-0.5 truncate">
              {selectedCity.subtitle} · {selectedCity.outfit}
            </p>
            <p className="text-xs font-extrabold text-rose-700 mt-1 truncate">
              سوغات: {selectedCity.souvenir}
            </p>
          </div>

          {/* Character + Souvenir Framed Portrait */}
          <div className="rounded-2xl border-2 border-amber-400 bg-white shadow-sm overflow-hidden shrink-0">
            <CityCharacterPortrait
              cityId={selectedCity.id}
              locked={!isSelectedUnlocked}
              size="card"
            />
          </div>
        </footer>
      </div>
    </div>
  );
};
