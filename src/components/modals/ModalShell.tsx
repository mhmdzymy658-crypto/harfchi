import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

export const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-md',
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231206]/65 backdrop-blur-xs p-3 sm:p-5 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.playClick();
          onClose();
        }
      }}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[88vh] flex flex-col rounded-[28px] bg-gradient-to-b from-[#FFFDF7] to-[#FAF0D7] border-[3px] border-amber-400 shadow-[0_20px_50px_rgba(35,18,6,0.45)] overflow-hidden`}
      >
        {/* Header */}
        <div className="relative flex items-center justify-between px-5 py-4 bg-gradient-to-b from-amber-400 to-amber-500 border-b-2 border-amber-600 text-amber-950">
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl leading-tight truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs font-bold text-amber-950/80 mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-xl bg-amber-950/15 hover:bg-amber-950/25 flex items-center justify-center text-amber-950 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5 stroke-[2.75]" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3">{children}</div>
      </div>
    </div>
  );
};
