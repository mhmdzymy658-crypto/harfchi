import { CrosswordCell, CrosswordLayout, WordPlacement } from '../types/game';
import { splitLetters } from './persian';

interface GridSlot {
  char: string;
  wordIndices: number[];
}

function key(r: number, c: number): string {
  return `${r},${c}`;
}

/**
 * Builds a clean, compact Persian Right-to-Left crossword layout.
 * Horizontal words ('H') read Right-to-Left: (r, startCol), (r, startCol - 1), ...
 * Vertical words ('V') read Top-to-Bottom: (startRow, c), (startRow + 1, c), ...
 */
export function buildCrosswordLayout(words: string[]): CrosswordLayout {
  // Preserve original wordIndex mapping while placing longest words first for clean branching
  const indexed = words.map((word, wordIndex) => ({
    word,
    chars: splitLetters(word),
    wordIndex,
  }));

  const sorted = [...indexed].sort((a, b) => b.chars.length - a.chars.length);

  const grid = new Map<string, GridSlot>();
  const placements: WordPlacement[] = [];

  const getBounds = () => {
    let minR = Infinity;
    let maxR = -Infinity;
    let minC = Infinity;
    let maxC = -Infinity;
    for (const k of grid.keys()) {
      const [r, c] = k.split(',').map(Number);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    }
    if (minR === Infinity) return { minR: 0, maxR: 0, minC: 0, maxC: 0 };
    return { minR, maxR, minC, maxC };
  };

  const placeWord = (
    word: string,
    chars: string[],
    wordIndex: number,
    startR: number,
    startC: number,
    dir: 'H' | 'V'
  ) => {
    for (let i = 0; i < chars.length; i++) {
      const r = dir === 'V' ? startR + i : startR;
      const c = dir === 'H' ? startC - i : startC;
      const k = key(r, c);
      const existing = grid.get(k);
      if (existing) {
        if (!existing.wordIndices.includes(wordIndex)) {
          existing.wordIndices.push(wordIndex);
        }
      } else {
        grid.set(k, { char: chars[i], wordIndices: [wordIndex] });
      }
    }
    placements.push({
      word,
      wordIndex,
      row: startR,
      col: startC,
      direction: dir,
    });
  };

  const canPlace = (
    chars: string[],
    startR: number,
    startC: number,
    dir: 'H' | 'V'
  ): { valid: boolean; intersections: number } => {
    let intersections = 0;

    // Check cell right before start and right after end
    const beforeR = dir === 'V' ? startR - 1 : startR;
    const beforeC = dir === 'H' ? startC + 1 : startC;
    if (grid.has(key(beforeR, beforeC))) return { valid: false, intersections: 0 };

    const afterR = dir === 'V' ? startR + chars.length : startR;
    const afterC = dir === 'H' ? startC - chars.length : startC;
    if (grid.has(key(afterR, afterC))) return { valid: false, intersections: 0 };

    for (let i = 0; i < chars.length; i++) {
      const r = dir === 'V' ? startR + i : startR;
      const c = dir === 'H' ? startC - i : startC;
      const k = key(r, c);
      const existing = grid.get(k);

      if (existing) {
        if (existing.char !== chars[i]) {
          return { valid: false, intersections: 0 };
        }
        intersections++;
      } else {
        // Side neighbors must be empty so unrelated words don't touch orthogonally
        if (dir === 'H') {
          if (grid.has(key(r - 1, c)) || grid.has(key(r + 1, c))) {
            return { valid: false, intersections: 0 };
          }
        } else {
          if (grid.has(key(r, c - 1)) || grid.has(key(r, c + 1))) {
            return { valid: false, intersections: 0 };
          }
        }
      }
    }

    return { valid: intersections > 0, intersections };
  };

  sorted.forEach((item, idx) => {
    if (idx === 0) {
      // First longest word horizontal at row 0, right-to-left
      placeWord(item.word, item.chars, item.wordIndex, 0, item.chars.length - 1, 'H');
      return;
    }

    let bestCandidate: {
      startR: number;
      startC: number;
      dir: 'H' | 'V';
      score: number;
    } | null = null;

    const currentBounds = getBounds();

    // Try intersecting with every matching letter currently on the grid
    for (const [k, slot] of grid.entries()) {
      const [er, ec] = k.split(',').map(Number);

      for (let i = 0; i < item.chars.length; i++) {
        if (item.chars[i] !== slot.char) continue;

        for (const dir of ['V', 'H'] as const) {
          const startR = dir === 'V' ? er - i : er;
          const startC = dir === 'H' ? ec + i : ec;

          const check = canPlace(item.chars, startR, startC, dir);
          if (!check.valid) continue;

          const endR = dir === 'V' ? startR + item.chars.length - 1 : startR;
          const endC = dir === 'H' ? startC - (item.chars.length - 1) : startC;

          const newMinR = Math.min(currentBounds.minR, startR, endR);
          const newMaxR = Math.max(currentBounds.maxR, startR, endR);
          const newMinC = Math.min(currentBounds.minC, startC, endC);
          const newMaxC = Math.max(currentBounds.maxC, startC, endC);

          const width = newMaxC - newMinC + 1;
          const height = newMaxR - newMinR + 1;
          const area = width * height;
          const aspectPenalty = Math.abs(width - height) * 2;

          const score = check.intersections * 120 - area - aspectPenalty;

          if (!bestCandidate || score > bestCandidate.score) {
            bestCandidate = { startR, startC, dir, score };
          }
        }
      }
    }

    if (bestCandidate) {
      placeWord(
        item.word,
        item.chars,
        item.wordIndex,
        bestCandidate.startR,
        bestCandidate.startC,
        bestCandidate.dir
      );
    } else {
      // Fallback: place neatly below the grid, centered horizontally
      const bounds = getBounds();
      const targetRow = bounds.maxR + 2;
      const centerCol = Math.floor((bounds.minC + bounds.maxC) / 2);
      const startC = centerCol + Math.floor(item.chars.length / 2);
      placeWord(item.word, item.chars, item.wordIndex, targetRow, startC, 'H');
    }
  });

  const finalBounds = getBounds();
  const rowOffset = -finalBounds.minR;
  const colOffset = -finalBounds.minC;

  const cells: CrosswordCell[] = [];
  for (const [k, slot] of grid.entries()) {
    const [r, c] = k.split(',').map(Number);
    cells.push({
      row: r + rowOffset,
      col: c + colOffset,
      char: slot.char,
      wordIndices: slot.wordIndices,
    });
  }

  const normalizedPlacements: WordPlacement[] = placements
    .map((p) => ({
      ...p,
      row: p.row + rowOffset,
      col: p.col + colOffset,
    }))
    .sort((a, b) => a.wordIndex - b.wordIndex);

  return {
    rows: finalBounds.maxR - finalBounds.minR + 1,
    cols: finalBounds.maxC - finalBounds.minC + 1,
    cells,
    placements: normalizedPlacements,
  };
}
