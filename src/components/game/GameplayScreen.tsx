import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Coins,
  Delete,
  Lightbulb,
  Map as MapIcon,
  Shuffle,
  Sparkles,
  Star,
  Wand2,
} from 'lucide-react';
import { getCityByLevel } from '../../data/cities';
import { getLevelById } from '../../data/levels';
import { PERSIAN_DICTIONARY_SET } from '../../data/persianDictionary';
import { CityChapter, LevelSaveState } from '../../types/game';
import { buildCrosswordLayout } from '../../utils/crossword';
import {
  canFormFromLetters,
  getDifficultyLabel,
  normalizePersian,
  shuffleArray,
  splitLetters,
  toPersianDigits,
} from '../../utils/persian';
import { soundEngine } from '../../utils/sound';
import { Button3D } from '../common/Button3D';
import { CityCharacterPortrait } from '../common/CityCharacterPortrait';
import { CoinBadge } from '../common/CoinBadge';
import { SparkleBurst } from '../common/SparkleBurst';
import { ModalShell } from '../modals/ModalShell';
import { CrosswordBoard } from './CrosswordBoard';
import { LetterWheel } from './LetterWheel';

interface GameplayScreenProps {
  levelId: number;
  coins: number;
  bonusMeterCount: number;
  levelSave: LevelSaveState;
  onGoHome: () => void;
  onOpenLevelMap: () => void;
  onOpenShop: () => void;
  onFoundWord: (levelId: number, word: string, combo: number) => void;
  onBonusWord: (levelId: number, word: string) => { chestRewarded: number };
  onSpendHintLetter: (levelId: number, cellKey: string, cost: number) => boolean;
  onSpendHintWord: (levelId: number, word: string, cost: number) => boolean;
  onCompleteLevel: (levelId: number) => void;
  onNextLevel: (nextId: number) => void;
}

interface VictorySnapshot {
  levelId: number;
  stars: number;
  rewardCoins: number;
  wordsCount: number;
  city: CityChapter;
  nextCity: CityChapter;
  unlockedNewCity: boolean;
}

const LETTER_HINT_COST = 25;
const WORD_HINT_COST = 75;

const PRAISE_WORDS = ['آفرین!', 'عالی بود!', 'فوق‌العاده!', 'درخشان!', 'هوشمندانه!'];

export const GameplayScreen: React.FC<GameplayScreenProps> = ({
  levelId,
  coins,
  bonusMeterCount,
  levelSave,
  onGoHome,
  onOpenLevelMap,
  onOpenShop,
  onFoundWord,
  onBonusWord,
  onSpendHintLetter,
  onSpendHintWord,
  onCompleteLevel,
  onNextLevel,
}) => {
  const level = useMemo(() => getLevelById(levelId), [levelId]);
  const city = useMemo(() => getCityByLevel(levelId), [levelId]);
  const layout = useMemo(() => buildCrosswordLayout(level.words), [level.words]);

  const [wheelLetters, setWheelLetters] = useState<string[]>(level.letters);
  const [previewWord, setPreviewWord] = useState('');
  const [typedWord, setTypedWord] = useState('');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [characterQuote, setCharacterQuote] = useState<string>(
    city.dialogues[level.id % city.dialogues.length] ?? city.subtitle
  );
  const [feedback, setFeedback] = useState<{
    text: string;
    tone: 'success' | 'bonus' | 'warn' | 'error';
  } | null>(null);
  const [shakePreview, setShakePreview] = useState(false);
  const [sparkle, setSparkle] = useState<'gold' | 'emerald' | 'violet' | null>(null);
  const [recentlyFoundWord, setRecentlyFoundWord] = useState<string | null>(null);
  const [recentlyHintedCell, setRecentlyHintedCell] = useState<string | null>(null);
  const [combo, setCombo] = useState(0);
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [victorySnapshot, setVictorySnapshot] = useState<VictorySnapshot | null>(null);

  // Ref prevents React cleanup from ever cancelling the completion timer
  const completionTriggeredRef = useRef<number | null>(null);

  // Reset transient UI state whenever levelId changes
  useEffect(() => {
    setWheelLetters(level.letters);
    setPreviewWord('');
    setTypedWord('');
    setFeedback(null);
    setRecentlyFoundWord(null);
    setRecentlyHintedCell(null);
    setCombo(0);
    setShowBonusModal(false);
    setVictorySnapshot(null);
    completionTriggeredRef.current = null;
    const initialIdx = level.id % city.dialogues.length;
    setDialogueIndex(initialIdx);
    setCharacterQuote(city.dialogues[initialIdx] ?? city.subtitle);
  }, [level, city]);

  const allWordsFound = level.words.every((w) =>
    levelSave.foundWords.includes(w)
  );

  // Trigger stage completion cleanly without cancelling its own timer
  useEffect(() => {
    if (!allWordsFound) return;
    if (completionTriggeredRef.current === level.id) return;

    completionTriggeredRef.current = level.id;
    const hintsUsed = levelSave.hintsUsed;
    const stars = hintsUsed === 0 ? 3 : hintsUsed <= 2 ? 2 : 1;
    const nextCity = getCityByLevel(level.id + 1);
    const unlockedNewCity = nextCity.id !== city.id;

    const timer = window.setTimeout(() => {
      soundEngine.playLevelComplete();
      setVictorySnapshot({
        levelId: level.id,
        stars,
        rewardCoins: level.rewardCoins,
        wordsCount: level.words.length,
        city,
        nextCity,
        unlockedNewCity,
      });
      onCompleteLevel(level.id);
    }, 500);

    return () => {
      window.clearTimeout(timer);
    };
  }, [allWordsFound, level, city, levelSave.hintsUsed, onCompleteLevel]);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'bonus' | 'warn' | 'error') => {
      setFeedback({ text, tone });
      window.setTimeout(() => {
        setFeedback((prev) => (prev?.text === text ? null : prev));
      }, 1500);
    },
    []
  );

  const cycleDialogue = () => {
    soundEngine.playClick();
    const nextIdx = (dialogueIndex + 1) % city.dialogues.length;
    setDialogueIndex(nextIdx);
    setCharacterQuote(city.dialogues[nextIdx]);
  };

  const handleShuffle = useCallback(() => {
    setWheelLetters((prev) => shuffleArray(prev));
  }, []);

  const submitWord = useCallback(
    (rawWord: string) => {
      if (victorySnapshot) return;
      const normalized = normalizePersian(rawWord);
      if (normalized.length < 2) return;

      // 1. Target word check
      if (level.words.includes(normalized)) {
        if (levelSave.foundWords.includes(normalized)) {
          soundEngine.playAlreadyFound();
          showToast('این کلمه قبلاً پیدا شده است', 'warn');
          setCombo(0);
          return;
        }
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        onFoundWord(level.id, normalized, nextCombo);
        soundEngine.playSuccessWord();
        setRecentlyFoundWord(normalized);
        setSparkle('emerald');
        setCharacterQuote(
          `باریکلا! «${normalized}» رو عالی ساختی!`
        );
        window.setTimeout(() => setSparkle(null), 650);
        window.setTimeout(() => setRecentlyFoundWord(null), 850);
        const praise = PRAISE_WORDS[(nextCombo - 1) % PRAISE_WORDS.length];
        showToast(
          nextCombo >= 2
            ? `${praise} زنجیره ${toPersianDigits(nextCombo)}`
            : praise,
          'success'
        );
        return;
      }

      // 2. Valid Persian Bonus Word check
      if (
        PERSIAN_DICTIONARY_SET.has(normalized) &&
        canFormFromLetters(normalized, level.letters)
      ) {
        if (levelSave.bonusWords.includes(normalized)) {
          soundEngine.playAlreadyFound();
          showToast('این کلمه اضافه قبلاً ثبت شده', 'warn');
          return;
        }
        const { chestRewarded } = onBonusWord(level.id, normalized);
        soundEngine.playBonusWord();
        setSparkle('gold');
        setCharacterQuote(
          `چه واژه قشنگی! «${normalized}» سکه اضافه آورد!`
        );
        window.setTimeout(() => setSparkle(null), 650);
        if (chestRewarded > 0) {
          showToast(
            `کلمه اضافه! +۳ و جایزه صندوق +${toPersianDigits(chestRewarded)} سکه`,
            'bonus'
          );
        } else {
          showToast('کلمه اضافه معتبر! +۳ سکه', 'bonus');
        }
        return;
      }

      // 3. Invalid word
      soundEngine.playWrongWord();
      setCombo(0);
      setShakePreview(true);
      window.setTimeout(() => setShakePreview(false), 340);
      showToast('واژه در جدول نیست', 'error');
    },
    [
      victorySnapshot,
      level.words,
      level.letters,
      level.id,
      levelSave.foundWords,
      levelSave.bonusWords,
      combo,
      onFoundWord,
      onBonusWord,
      showToast,
    ]
  );

  // Desktop keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (victorySnapshot || showBonusModal) return;
      if (e.key === ' ') {
        e.preventDefault();
        soundEngine.playShuffle();
        handleShuffle();
        return;
      }
      if (e.key === 'Backspace') {
        setTypedWord((prev) => prev.slice(0, -1));
        return;
      }
      if (e.key === 'Enter') {
        if (typedWord.length >= 2) {
          submitWord(typedWord);
          setTypedWord('');
        }
        return;
      }
      if (/^[\u0600-\u06FF]$/.test(e.key)) {
        const ch = normalizePersian(e.key);
        const candidate = typedWord + ch;
        if (canFormFromLetters(candidate, level.letters)) {
          soundEngine.playSelectStep(splitLetters(typedWord).length);
          setTypedWord(candidate);
        } else {
          soundEngine.playWrongWord();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    victorySnapshot,
    showBonusModal,
    typedWord,
    level.letters,
    handleShuffle,
    submitWord,
  ]);

  const handleRevealLetter = () => {
    if (victorySnapshot) return;
    if (coins < LETTER_HINT_COST) {
      soundEngine.playWrongWord();
      showToast('سکه کافی نیست! به فروشگاه سر بزنید', 'warn');
      onOpenShop();
      return;
    }

    const foundSet = new Set<number>();
    level.words.forEach((w, idx) => {
      if (levelSave.foundWords.includes(w)) foundSet.add(idx);
    });

    const unrevealed = layout.cells.filter((cell) => {
      const k = `${cell.row},${cell.col}`;
      const revealedByWord = cell.wordIndices.some((i) => foundSet.has(i));
      return !revealedByWord && !levelSave.revealedCells.includes(k);
    });

    if (unrevealed.length === 0) return;
    const chosen = unrevealed[Math.floor(Math.random() * unrevealed.length)];
    const k = `${chosen.row},${chosen.col}`;
    const ok = onSpendHintLetter(level.id, k, LETTER_HINT_COST);
    if (ok) {
      soundEngine.playHint();
      setRecentlyHintedCell(k);
      setCharacterQuote('بیا رفیق، این یک حرف هم به عنوان راهنما!');
      window.setTimeout(() => setRecentlyHintedCell(null), 900);
    }
  };

  const handleRevealWord = () => {
    if (victorySnapshot) return;
    if (coins < WORD_HINT_COST) {
      soundEngine.playWrongWord();
      showToast('سکه کافی نیست! به فروشگاه سر بزنید', 'warn');
      onOpenShop();
      return;
    }

    const remaining = level.words.filter((w) => !levelSave.foundWords.includes(w));
    if (remaining.length === 0) return;

    const sorted = [...remaining].sort(
      (a, b) => splitLetters(a).length - splitLetters(b).length
    );
    const chosen = sorted[0];
    const ok = onSpendHintWord(level.id, chosen, WORD_HINT_COST);
    if (ok) {
      soundEngine.playHint();
      setRecentlyFoundWord(chosen);
      setSparkle('violet');
      setCharacterQuote(`کلمه «${chosen}» برات روشن شد!`);
      window.setTimeout(() => setSparkle(null), 700);
      window.setTimeout(() => setRecentlyFoundWord(null), 900);
    }
  };

  const displayComposed = previewWord || typedWord;
  const visibleFoundWords = victorySnapshot ? level.words : levelSave.foundWords;

  return (
    <div className="relative flex flex-col justify-between min-h-[100dvh] w-full max-w-2xl mx-auto px-3 sm:px-5 pt-2.5 pb-3">
      {/* Top HUD */}
      <header className="flex items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button3D
            variant="cream"
            size="icon"
            onClick={onGoHome}
            aria-label="صفحه اصلی"
            title="صفحه اصلی"
          >
            <ArrowRight className="w-5 h-5" />
          </Button3D>
          <Button3D
            variant="sky"
            size="icon"
            onClick={onOpenLevelMap}
            aria-label="نقشه مراحل"
            title="نقشه مراحل"
          >
            <MapIcon className="w-5 h-5" />
          </Button3D>
        </div>

        {/* Center Level Banner */}
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="rounded-2xl bg-gradient-to-b from-[#FFFDF7] to-[#F7E5C0] border-2 border-amber-400 px-3 py-0.5 shadow-sm">
            <div className="font-display text-base sm:text-lg text-[#451A03] leading-tight whitespace-nowrap">
              مرحله {toPersianDigits(level.id)} · {city.name}
            </div>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-bold text-[#6B4423]">
            <span>{getDifficultyLabel(level.difficulty)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {toPersianDigits(visibleFoundWords.length)} از{' '}
              {toPersianDigits(level.words.length)} کلمه
            </span>
          </div>
        </div>

        <CoinBadge coins={coins} onClick={onOpenShop} />
      </header>

      {/* City Character Avatar + Speech Bubble Dialogue */}
      <div className="flex items-center justify-center gap-2.5 mt-1.5 z-20 px-1">
        <button
          type="button"
          onClick={cycleDialogue}
          title={`${city.characterName} (${city.outfit})`}
          aria-label="تغییر دیالوگ کاراکتر"
          className="relative w-12 h-12 rounded-full border-[2.5px] border-amber-400 bg-white shadow-md overflow-hidden shrink-0 cursor-pointer transition-transform active:scale-95"
        >
          <CityCharacterPortrait cityId={city.id} size="avatar" />
        </button>

        <div
          onClick={cycleDialogue}
          className="relative max-w-xs sm:max-w-sm rounded-2xl rounded-tr-xs bg-[#FFFDF7]/95 border-2 border-amber-300 px-3 py-1.5 shadow-sm cursor-pointer"
        >
          <div className="text-[10px] font-extrabold text-amber-700 leading-none mb-0.5">
            {city.characterName} · {city.name}
          </div>
          <p className="text-xs font-bold text-[#451A03] leading-snug">
            {characterQuote}
          </p>
        </div>
      </div>

      {/* Center Crossword Board */}
      <main className="relative flex-1 flex flex-col items-center justify-center my-1 z-10">
        <SparkleBurst active={sparkle !== null} tone={sparkle ?? 'gold'} />

        <CrosswordBoard
          layout={layout}
          foundWords={visibleFoundWords}
          words={level.words}
          revealedCells={levelSave.revealedCells}
          recentlyFoundWord={recentlyFoundWord}
          recentlyHintedCell={recentlyHintedCell}
        />

        {/* Feedback Toast or Live Composing Preview */}
        <div className="h-10 mt-1.5 flex items-center justify-center w-full">
          {displayComposed ? (
            <div
              className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-b from-[#3E2412] to-[#261408] border-2 border-amber-400 px-4 py-1 shadow-lg ${
                shakePreview ? 'animate-shake' : ''
              }`}
            >
              <span className="text-lg sm:text-xl font-black text-amber-100 tracking-widest">
                {displayComposed}
              </span>
              {typedWord && !previewWord && (
                <button
                  type="button"
                  onClick={() => setTypedWord((p) => p.slice(0, -1))}
                  className="text-amber-300 hover:text-white cursor-pointer"
                  aria-label="پاک کردن آخرین حرف"
                >
                  <Delete className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : feedback ? (
            <div
              className={`rounded-2xl px-4 py-1 text-xs sm:text-sm font-extrabold shadow-md border animate-fade-in ${
                feedback.tone === 'success'
                  ? 'bg-emerald-500 border-emerald-300 text-white'
                  : feedback.tone === 'bonus'
                  ? 'bg-amber-400 border-amber-200 text-amber-950'
                  : feedback.tone === 'warn'
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-rose-500 border-rose-300 text-white'
              }`}
            >
              {feedback.text}
            </div>
          ) : level.id === 1 && visibleFoundWords.length === 0 ? (
            <p className="text-[11px] font-bold text-[#78350F]/80">
              انگشت یا نشانگر موس را روی حروف دایره بکشید
            </p>
          ) : null}
        </div>
      </main>

      {/* Bottom Controls + Letter Wheel */}
      <footer className="relative flex items-end justify-center gap-2.5 sm:gap-6 pb-0.5 z-20">
        {/* Left Action Column */}
        <div className="flex flex-col gap-2 items-center">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setShowBonusModal(true);
            }}
            aria-label="کلمات اضافه"
            className="relative flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 border-b-4 border-amber-700 text-amber-950 shadow-md active:translate-y-[3px] active:border-b-0 transition-transform cursor-pointer"
          >
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-[11px] font-extrabold mt-0.5">اضافه</span>
            <span className="text-[10px] font-black bg-amber-950/15 px-1.5 rounded-md mt-0.5 tabular-nums">
              {toPersianDigits(bonusMeterCount)}/۵
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playShuffle();
              handleShuffle();
            }}
            aria-label="مخلوط کردن حروف"
            className="flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-2xl bg-gradient-to-b from-sky-400 to-sky-600 border-b-4 border-sky-800 text-white shadow-md active:translate-y-[3px] active:border-b-0 transition-transform cursor-pointer"
          >
            <Shuffle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-[11px] font-extrabold mt-0.5">جابجایی</span>
          </button>
        </div>

        {/* Center Letter Wheel */}
        <LetterWheel
          letters={wheelLetters}
          onPreviewChange={setPreviewWord}
          onSubmitWord={submitWord}
          onShuffle={handleShuffle}
          disabled={victorySnapshot !== null}
        />

        {/* Right Action Column */}
        <div className="flex flex-col gap-2 items-center">
          <button
            type="button"
            onClick={handleRevealLetter}
            aria-label="نمایش یک حرف"
            className="flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-2xl bg-gradient-to-b from-violet-400 to-violet-600 border-b-4 border-violet-800 text-white shadow-md active:translate-y-[3px] active:border-b-0 transition-transform cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-[11px] font-extrabold mt-0.5">حرف</span>
            <span className="text-[10px] font-black bg-black/20 px-1.5 rounded-md mt-0.5 tabular-nums">
              {toPersianDigits(LETTER_HINT_COST)}
            </span>
          </button>

          <button
            type="button"
            onClick={handleRevealWord}
            aria-label="نمایش یک کلمه"
            className="flex flex-col items-center justify-center w-14 sm:w-16 py-1.5 rounded-2xl bg-gradient-to-b from-teal-400 to-teal-600 border-b-4 border-teal-800 text-white shadow-md active:translate-y-[3px] active:border-b-0 transition-transform cursor-pointer"
          >
            <Wand2 className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-[10px] sm:text-[11px] font-extrabold mt-0.5">کلمه</span>
            <span className="text-[10px] font-black bg-black/20 px-1.5 rounded-md mt-0.5 tabular-nums">
              {toPersianDigits(WORD_HINT_COST)}
            </span>
          </button>
        </div>
      </footer>

      {/* Bonus Words Modal */}
      <ModalShell
        open={showBonusModal}
        onClose={() => setShowBonusModal(false)}
        title="جدول کلمات اضافه"
        subtitle="واژه‌های معتبر فارسی خارج از جدول به شما سکه می‌دهند"
      >
        <div className="rounded-2xl bg-amber-100/80 border border-amber-300 p-3.5 text-center space-y-2">
          <div className="text-xs font-bold text-amber-900">
            پیشرفت صندوق جایزه (+۲۵ سکه):{' '}
            <span className="font-black tabular-nums">
              {toPersianDigits(bonusMeterCount)} از ۵
            </span>
          </div>
          <div className="h-3 rounded-full bg-white/80 overflow-hidden border border-amber-300">
            <div
              className="h-full bg-gradient-to-l from-amber-400 to-amber-600 transition-all duration-300"
              style={{ width: `${(bonusMeterCount / 5) * 100}%` }}
            />
          </div>
        </div>

        {levelSave.bonusWords.length === 0 ? (
          <div className="py-6 text-center text-sm text-[#6B4423] font-medium">
            هنوز کلمه اضافه‌ای در این مرحله پیدا نکرده‌اید. واژه‌های فارسی معتبر دیگر را امتحان کنید!
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 pt-1">
            {levelSave.bonusWords.map((w) => (
              <span
                key={w}
                className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-sm font-extrabold text-[#451A03] shadow-xs"
              >
                {w}
              </span>
            ))}
          </div>
        )}
      </ModalShell>

      {/* Stage Complete Victory Modal */}
      <ModalShell
        open={victorySnapshot !== null}
        onClose={() => {
          if (victorySnapshot) {
            onNextLevel(victorySnapshot.levelId + 1);
          }
        }}
        title={
          victorySnapshot
            ? `مرحله ${toPersianDigits(victorySnapshot.levelId)} کامل شد!`
            : ''
        }
        subtitle={victorySnapshot?.city.title}
      >
        {victorySnapshot && (
          <div className="flex flex-col items-center text-center space-y-4 py-1">
            {/* Stars */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3].map((idx) => (
                <Star
                  key={idx}
                  className={`w-11 h-11 transition-transform ${
                    idx <= victorySnapshot.stars
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_3px_6px_rgba(245,158,11,0.45)] scale-105'
                      : 'text-amber-200 fill-amber-100'
                  }`}
                />
              ))}
            </div>

            {/* Character Celebration Dialogue */}
            <div className="w-full rounded-2xl bg-white/90 border-2 border-amber-300 p-3 flex items-center gap-3 text-right">
              <div className="rounded-xl border-2 border-amber-400 bg-white overflow-hidden shrink-0">
                <CityCharacterPortrait
                  cityId={victorySnapshot.city.id}
                  size="avatar"
                />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-amber-800">
                  {victorySnapshot.city.characterName}
                </div>
                <p className="text-xs font-bold text-[#451A03] mt-0.5">
                  عالی بود قهرمان! این مرحله رو هم با موفقیت پشت سر گذاشتی!
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border-2 border-amber-300 px-5 py-3 w-full flex items-center justify-around">
              <div>
                <div className="text-xs font-bold text-[#78350F]">پاداش مرحله</div>
                <div className="flex items-center justify-center gap-1 text-lg font-black text-amber-800 mt-0.5 tabular-nums">
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span>+{toPersianDigits(victorySnapshot.rewardCoins)}</span>
                </div>
              </div>
              <div className="h-8 w-px bg-amber-200" />
              <div>
                <div className="text-xs font-bold text-[#78350F]">کلمات کشف‌شده</div>
                <div className="text-lg font-black text-emerald-700 mt-0.5 tabular-nums">
                  {toPersianDigits(victorySnapshot.wordsCount)}
                </div>
              </div>
            </div>

            {victorySnapshot.unlockedNewCity && (
              <div className="w-full rounded-2xl bg-gradient-to-l from-teal-50 to-amber-50 border-2 border-teal-400 p-3 flex items-center gap-3 text-right">
                <div className="rounded-xl border-2 border-amber-400 bg-white overflow-hidden shrink-0 shadow-xs">
                  <CityCharacterPortrait
                    cityId={victorySnapshot.nextCity.id}
                    size="card"
                    className="!w-16 !h-16"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-teal-900">
                    قفل شهر جدید باز شد: {victorySnapshot.nextCity.name}!
                  </div>
                  <div className="text-[11px] font-bold text-[#6B4423] mt-0.5">
                    {victorySnapshot.nextCity.characterName} ·{' '}
                    {victorySnapshot.nextCity.outfit}
                  </div>
                  <div className="text-[11px] font-extrabold text-rose-700 mt-0.5">
                    سوغات: {victorySnapshot.nextCity.souvenir}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-1">
              <Button3D
                variant="emerald"
                size="lg"
                className="flex-1"
                onClick={() => {
                  const nextId = victorySnapshot.levelId + 1;
                  setVictorySnapshot(null);
                  onNextLevel(nextId);
                }}
              >
                <span>مرحله بعدی ({toPersianDigits(victorySnapshot.levelId + 1)})</span>
              </Button3D>
              <Button3D
                variant="cream"
                size="lg"
                onClick={() => {
                  setVictorySnapshot(null);
                  onOpenLevelMap();
                }}
              >
                <MapIcon className="w-5 h-5" />
                <span>نقشه</span>
              </Button3D>
            </div>
          </div>
        )}
      </ModalShell>
    </div>
  );
};
