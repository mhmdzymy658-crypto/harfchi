import React from 'react';
import { CrosswordLayout } from '../../types/game';

interface CrosswordBoardProps {
  layout: CrosswordLayout;
  foundWords: string[];
  words: string[];
  revealedCells: string[];
  recentlyFoundWord: string | null;
  recentlyHintedCell: string | null;
}

export const CrosswordBoard: React.FC<CrosswordBoardProps> = ({
  layout,
  foundWords,
  words,
  revealedCells,
  recentlyFoundWord,
  recentlyHintedCell,
}) => {
  const foundIndexSet = new Set<number>();
  words.forEach((w, idx) => {
    if (foundWords.includes(w)) foundIndexSet.add(idx);
  });

  const recentlyFoundIdx = recentlyFoundWord
    ? words.indexOf(recentlyFoundWord)
    : -1;

  // Build fast lookup map for cells
  const cellMap = new Map<string, (typeof layout.cells)[number]>();
  for (const cell of layout.cells) {
    cellMap.set(`${cell.row},${cell.col}`, cell);
  }

  // Responsive tile sizing so even 10-column or 8-row grids fit without scrolling
  const maxDim = Math.max(layout.cols, layout.rows);
  const tileSizeClass =
    maxDim <= 5
      ? 'w-11 h-11 sm:w-13 sm:h-13 text-xl sm:text-2xl'
      : maxDim <= 7
      ? 'w-9 h-9 sm:w-11 sm:h-11 text-lg sm:text-xl'
      : maxDim <= 9
      ? 'w-8 h-8 sm:w-10 sm:h-10 text-base sm:text-lg'
      : 'w-7 h-7 sm:w-9 sm:h-9 text-sm sm:text-base';

  return (
    <div
      dir="ltr"
      className="flex items-center justify-center w-full px-2 py-1 select-none"
    >
      <div
        className="inline-grid gap-1.5 sm:gap-2 p-2.5 sm:p-3.5 rounded-3xl bg-[#FFFDF7]/60 backdrop-blur-[2px] border border-amber-300/60 shadow-[0_8px_24px_rgba(120,53,15,0.1)]"
        style={{
          gridTemplateColumns: `repeat(${layout.cols}, auto)`,
        }}
      >
        {Array.from({ length: layout.rows }).map((_, r) =>
          Array.from({ length: layout.cols }).map((__, c) => {
            const k = `${r},${c}`;
            const cell = cellMap.get(k);

            if (!cell) {
              return <div key={k} className={`${tileSizeClass} pointer-events-none`} />;
            }

            const isWordFound = cell.wordIndices.some((idx) =>
              foundIndexSet.has(idx)
            );
            const isHinted = revealedCells.includes(k);
            const isVisible = isWordFound || isHinted;
            const isJustFound =
              recentlyFoundIdx >= 0 &&
              cell.wordIndices.includes(recentlyFoundIdx);
            const isJustHinted = recentlyHintedCell === k;

            return (
              <div
                key={k}
                className={`${tileSizeClass} relative flex items-center justify-center rounded-xl font-black transition-all duration-200 ${
                  isWordFound
                    ? 'bg-gradient-to-b from-[#FFFDF7] to-[#FDE68A] border-2 border-amber-600 text-[#451A03] shadow-[0_3px_0_#B45309]'
                    : isHinted
                    ? 'bg-gradient-to-b from-[#ECFEFF] to-[#A5F3FC] border-2 border-teal-600 text-teal-950 shadow-[0_3px_0_#0F766E]'
                    : 'bg-[#FFF5DF]/85 border-2 border-[#D9A758]/65 text-transparent shadow-[inset_0_2px_5px_rgba(120,53,15,0.14)]'
                } ${
                  isJustFound
                    ? 'animate-tile-pop ring-2 ring-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.55)]'
                    : isJustHinted
                    ? 'animate-tile-pop ring-2 ring-teal-400 shadow-[0_0_14px_rgba(20,184,166,0.5)]'
                    : ''
                }`}
              >
                {isVisible && (
                  <span className="leading-none pt-0.5">{cell.char}</span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
