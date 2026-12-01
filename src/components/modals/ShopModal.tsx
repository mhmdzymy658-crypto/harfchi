import React from 'react';
import { BookOpen, Coins, Gift, Lightbulb, Sparkles, Wand2 } from 'lucide-react';
import { getTodayDateKey, toPersianDigits } from '../../utils/persian';
import { soundEngine } from '../../utils/sound';
import { Button3D } from '../common/Button3D';
import { ModalShell } from './ModalShell';

interface ShopModalProps {
  open: boolean;
  onClose: () => void;
  coins: number;
  maxUnlockedLevelId: number;
  bonusMeterCount: number;
  claimedFreeChests: string[];
  onClaimFreeChest: (chestId: string, coinsAmount: number) => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  open,
  onClose,
  coins,
  maxUnlockedLevelId,
  bonusMeterCount,
  claimedFreeChests,
  onClaimFreeChest,
}) => {
  const todayKey = `daily_gift_${getTodayDateKey()}`;
  const isDailyGiftClaimed = claimedFreeChests.includes(todayKey);

  const milestoneChests = [
    { id: 'chest_lvl_5', title: 'صندوق شهر اول', reqLevel: 5, coins: 60 },
    { id: 'chest_lvl_20', title: 'گنجینه اصفهان', reqLevel: 20, coins: 120 },
    { id: 'chest_lvl_60', title: 'هدیه سفر شیراز و تهران', reqLevel: 60, coins: 200 },
  ];

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="فروشگاه سکه و راهنما"
      subtitle={`موجودی فعلی شما: ${toPersianDigits(coins)} سکه`}
    >
      {/* Daily Free Chest */}
      <div className="rounded-2xl bg-gradient-to-l from-amber-100 to-[#FFFDF7] border-2 border-amber-400 p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-amber-400 to-amber-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-[#3B2314]">بسته هدیه روزانه</h3>
            <p className="text-xs text-[#6B4423] mt-0.5">
              روزی یک بار ۳۰ سکه رایگان هدیه بگیرید
            </p>
          </div>
        </div>
        <Button3D
          variant={isDailyGiftClaimed ? 'cream' : 'emerald'}
          size="sm"
          disabled={isDailyGiftClaimed}
          onClick={() => {
            soundEngine.playCoinClaim();
            onClaimFreeChest('daily_gift', 30);
          }}
        >
          <Coins className="w-4 h-4" />
          <span>{isDailyGiftClaimed ? 'دریافت شد' : '+۳۰ سکه'}</span>
        </Button3D>
      </div>

      {/* Milestone Treasure Chests */}
      <div className="space-y-2">
        <h3 className="text-sm font-extrabold text-[#4A2C16] px-1">
          صندوق‌های گنج پیشرفت
        </h3>
        {milestoneChests.map((chest) => {
          const claimed = claimedFreeChests.includes(chest.id);
          const unlocked = maxUnlockedLevelId >= chest.reqLevel;

          return (
            <div
              key={chest.id}
              className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <h4 className="font-extrabold text-sm text-[#3B2314]">
                  {chest.title}
                </h4>
                <p className="text-xs text-[#6B4423] mt-0.5">
                  رسیدن به مرحله {toPersianDigits(chest.reqLevel)}
                </p>
              </div>
              <Button3D
                variant={claimed ? 'cream' : unlocked ? 'amber' : 'cream'}
                size="sm"
                disabled={claimed || !unlocked}
                onClick={() => {
                  soundEngine.playCoinClaim();
                  onClaimFreeChest(chest.id, chest.coins);
                }}
              >
                <Coins className="w-4 h-4" />
                <span>
                  {claimed
                    ? 'باز شد'
                    : unlocked
                    ? `دریافت ${toPersianDigits(chest.coins)}`
                    : `قفل (مرحله ${toPersianDigits(chest.reqLevel)})`}
                </span>
              </Button3D>
            </div>
          );
        })}
      </div>

      {/* Hint & Bonus Words Guide */}
      <div className="rounded-2xl bg-white/85 border-2 border-amber-200 p-4 space-y-3">
        <div className="flex items-center gap-2 text-[#451A03]">
          <BookOpen className="w-5 h-5 text-amber-600" />
          <h3 className="font-extrabold text-sm">راهنمای ابزارهای بازی</h3>
        </div>

        <div className="space-y-2.5 text-xs text-[#5C3A21] leading-relaxed">
          <div className="flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
            <div>
              <strong>نمایش یک حرف (۲۵ سکه):</strong> یک خانه خالی از جدول را به صورت تصادفی روشن می‌کند.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Wand2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
            <div>
              <strong>نمایش یک کلمه کامل (۷۵ سکه):</strong> تمام حروف یک کلمه پنهان را در جدول قرار می‌دهد.
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>کلمات اضافه:</strong> هر کلمه فارسی معتبری که در جدول نیست به دیگ کلمات اضافه می‌رود (۳ سکه فوری + ۲۵ سکه پاداش هر ۵ کلمه! پیشرفت فعلی:{' '}
              <span className="font-black text-amber-800 tabular-nums">
                {toPersianDigits(bonusMeterCount)} از ۵
              </span>
              ).
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};
