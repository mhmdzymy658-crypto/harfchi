import React from 'react';
import { CheckCircle2, Coins, Target } from 'lucide-react';
import { DAILY_MISSIONS } from '../../data/missionsAndAchievements';
import { DailyMissionState } from '../../types/game';
import { toPersianDigits } from '../../utils/persian';
import { soundEngine } from '../../utils/sound';
import { Button3D } from '../common/Button3D';
import { ModalShell } from './ModalShell';

interface MissionsModalProps {
  open: boolean;
  onClose: () => void;
  missions: DailyMissionState;
  onClaim: (missionId: string) => void;
}

export const MissionsModal: React.FC<MissionsModalProps> = ({
  open,
  onClose,
  missions,
  onClaim,
}) => {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="مأموریت‌های روزانه"
      subtitle="با انجام چالش‌های امروز سکه جایزه بگیرید"
    >
      <div className="space-y-3">
        {DAILY_MISSIONS.map((m) => {
          const current = Math.min(missions[m.metric], m.target);
          const percent = Math.round((current / m.target) * 100);
          const isClaimed = missions.claimedIds.includes(m.id);
          const canClaim = current >= m.target && !isClaimed;

          return (
            <div
              key={m.id}
              className={`rounded-2xl p-3.5 border-2 transition-colors ${
                isClaimed
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : canClaim
                  ? 'bg-amber-50 border-amber-400 shadow-sm'
                  : 'bg-white/85 border-amber-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isClaimed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {isClaimed ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Target className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-sm sm:text-base text-[#3B2314]">
                      {m.title}
                    </h3>
                    <p className="text-xs text-[#6B4423] mt-0.5">{m.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-extrabold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-xl shrink-0">
                  <Coins className="w-3.5 h-3.5 text-amber-600" />
                  <span className="tabular-nums">{toPersianDigits(m.rewardCoins)}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1 h-2.5 rounded-full bg-amber-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isClaimed || canClaim ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#6B4423] tabular-nums shrink-0">
                  {toPersianDigits(current)} / {toPersianDigits(m.target)}
                </span>

                {canClaim && (
                  <Button3D
                    variant="emerald"
                    size="sm"
                    onClick={() => {
                      soundEngine.playCoinClaim();
                      onClaim(m.id);
                    }}
                  >
                    دریافت
                  </Button3D>
                )}
                {isClaimed && (
                  <span className="text-xs font-extrabold text-emerald-700">
                    دریافت شد
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
};
