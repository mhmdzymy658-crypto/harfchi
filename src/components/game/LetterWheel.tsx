import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface LetterWheelProps {
  letters: string[];
  onPreviewChange: (word: string) => void;
  onSubmitWord: (word: string) => void;
  onShuffle: () => void;
  disabled?: boolean;
}

interface Point {
  x: number;
  y: number;
}

export const LetterWheel: React.FC<LetterWheelProps> = ({
  letters,
  onPreviewChange,
  onSubmitWord,
  onShuffle,
  disabled = false,
}) => {
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [pointerPos, setPointerPos] = useState<Point | null>(null);
  const [wheelSize, setWheelSize] = useState(256);

  // Measure wheel once & on resize for accurate geometric hit-testing
  useEffect(() => {
    const updateSize = () => {
      if (wheelRef.current) {
        setWheelSize(wheelRef.current.clientWidth || 256);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const center = wheelSize / 2;
  const radius = wheelSize * 0.345;
  const nodeHitRadius = letters.length >= 7 ? 26 : 30;

  const nodePositions: Point[] = useMemo(() => {
    const count = letters.length;
    return letters.map((_, idx) => {
      // Start from top (-90deg) clockwise
      const angle = ((2 * Math.PI) / count) * idx - Math.PI / 2;
      return {
        x: center + Math.cos(angle) * radius,
        y: center + Math.sin(angle) * radius,
      };
    });
  }, [letters, center, radius]);

  // Keep preview word synchronized
  useEffect(() => {
    const word = selectedIndices.map((i) => letters[i] ?? '').join('');
    onPreviewChange(word);
  }, [selectedIndices, letters, onPreviewChange]);

  const getLocalPoint = (clientX: number, clientY: number): Point | null => {
    if (!wheelRef.current) return null;
    const rect = wheelRef.current.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const findHitNode = useCallback(
    (pt: Point): number => {
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < nodePositions.length; i++) {
        const np = nodePositions[i];
        const d = Math.hypot(pt.x - np.x, pt.y - np.y);
        if (d <= nodeHitRadius && d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    },
    [nodePositions, nodeHitRadius]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (!pt) return;

    const hitIdx = findHitNode(pt);
    if (hitIdx === -1) return;

    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if capture unsupported
    }

    setIsDragging(true);
    setPointerPos(pt);
    setSelectedIndices([hitIdx]);
    soundEngine.playSelectStep(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || disabled) return;
    const pt = getLocalPoint(e.clientX, e.clientY);
    if (!pt) return;
    setPointerPos(pt);

    const hitIdx = findHitNode(pt);
    if (hitIdx === -1) return;

    setSelectedIndices((prev) => {
      // Backtrack: dragging back to the second-to-last selected node pops the last letter
      if (prev.length >= 2 && hitIdx === prev[prev.length - 2]) {
        soundEngine.playDeselect();
        return prev.slice(0, -1);
      }
      if (prev.includes(hitIdx)) {
        return prev;
      }
      soundEngine.playSelectStep(prev.length);
      return [...prev, hitIdx];
    });
  };

  const finishSelection = () => {
    if (!isDragging) return;
    const formed = selectedIndices.map((i) => letters[i] ?? '').join('');
    setIsDragging(false);
    setPointerPos(null);
    setSelectedIndices([]);
    if (formed.length >= 2) {
      onSubmitWord(formed);
    }
  };

  // Build SVG polyline points
  const linePoints = useMemo(() => {
    if (selectedIndices.length === 0) return '';
    const pts = selectedIndices.map((idx) => {
      const p = nodePositions[idx];
      return `${p.x},${p.y}`;
    });
    if (isDragging && pointerPos) {
      pts.push(`${pointerPos.x},${pointerPos.y}`);
    }
    return pts.join(' ');
  }, [selectedIndices, nodePositions, isDragging, pointerPos]);

  const nodeSizeClass =
    letters.length >= 7
      ? 'w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-xl'
      : letters.length === 6
      ? 'w-11 h-11 sm:w-13 sm:h-13 text-xl sm:text-2xl'
      : 'w-12 h-12 sm:w-14 sm:h-14 text-xl sm:text-[25px]';

  return (
    <div className="relative flex items-center justify-center select-none">
      <div
        ref={wheelRef}
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishSelection}
        onPointerCancel={finishSelection}
        style={{ touchAction: 'none' }}
        className="relative w-[212px] h-[212px] sm:w-[260px] sm:h-[260px] rounded-full bg-gradient-to-b from-[#3E2412] via-[#2A160A] to-[#1D0E05] border-[5px] border-amber-400/90 shadow-[0_12px_30px_rgba(44,22,10,0.45),inset_0_4px_14px_rgba(255,215,128,0.2)] cursor-pointer"
      >
        {/* Inner decorative golden ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-full border border-amber-300/25"
        />

        {/* SVG Swipe Connector Line */}
        <svg
          width={wheelSize}
          height={wheelSize}
          viewBox={`0 0 ${wheelSize} ${wheelSize}`}
          className="pointer-events-none absolute inset-0 z-10"
        >
          {selectedIndices.length > 0 && (
            <>
              <polyline
                points={linePoints}
                fill="none"
                stroke="#F59E0B"
                strokeOpacity="0.4"
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={linePoints}
                fill="none"
                stroke="#FDE047"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}
        </svg>

        {/* Center Shuffle Button */}
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => {
            soundEngine.playShuffle();
            onShuffle();
          }}
          aria-label="مخلوط کردن حروف"
          title="مخلوط کردن حروف"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-b from-amber-300 to-amber-500 border-b-4 border-amber-700 text-amber-950 shadow-md transition-transform active:scale-90 cursor-pointer ${
            isDragging ? 'opacity-40 scale-90 pointer-events-none' : 'hover:brightness-105'
          }`}
        >
          <Shuffle className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Letter Nodes */}
        {letters.map((char, idx) => {
          const pos = nodePositions[idx];
          const isSelected = selectedIndices.includes(idx);
          const isLastSelected =
            selectedIndices.length > 0 &&
            selectedIndices[selectedIndices.length - 1] === idx;

          return (
            <div
              key={`${idx}-${char}`}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 ${nodeSizeClass} rounded-full flex items-center justify-center font-black transition-transform duration-100 pointer-events-none ${
                isSelected
                  ? `bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-[3px] border-white text-[#451A03] shadow-[0_0_18px_rgba(251,191,36,0.75)] ${
                      isLastSelected ? 'scale-115' : 'scale-108'
                    }`
                  : 'bg-gradient-to-b from-[#FFFDF7] to-[#F7E3B5] border-b-4 border-[#C89B54] text-[#3B2314] shadow-[0_4px_10px_rgba(0,0,0,0.35)]'
              }`}
            >
              <span className="leading-none pt-0.5">{char}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
