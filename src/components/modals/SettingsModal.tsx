import React, { useState } from 'react';
import {
  Palette,
  RotateCcw,
  Smartphone,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useOnlineStatus } from '../../hooks/usePWAInstall';
import { BackgroundTheme, GameSettings } from '../../types/game';
import { Button3D } from '../common/Button3D';
import { PWAInstallButton } from '../common/PWAInstallButton';
import { ModalShell } from './ModalShell';

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: GameSettings;
  onToggleSound: () => void;
  onToggleVibration: () => void;
  onSetTheme: (theme: BackgroundTheme) => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  onClose,
  settings,
  onToggleSound,
  onToggleVibration,
  onSetTheme,
  onResetProgress,
}) => {
  const isOnline = useOnlineStatus();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <ModalShell
      open={open}
      onClose={() => {
        setConfirmReset(false);
        onClose();
      }}
      title="تنظیمات بازی"
      subtitle="شخصی‌سازی صدا، لرزش و ظاهر حرفچی"
    >
      {/* Sound & Vibration Toggles */}
      <div className="space-y-2.5">
        <div className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              {settings.soundEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#3B2314]">جلوه‌های صوتی</div>
              <div className="text-xs text-[#6B4423]">صدای حروف، کلمات و تشویق</div>
            </div>
          </div>
          <Button3D
            variant={settings.soundEnabled ? 'emerald' : 'cream'}
            size="sm"
            onClick={onToggleSound}
          >
            {settings.soundEnabled ? 'روشن' : 'خاموش'}
          </Button3D>
        </div>

        <div className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#3B2314]">لرزش لمسی</div>
              <div className="text-xs text-[#6B4423]">بازخورد ویبره روی موبایل</div>
            </div>
          </div>
          <Button3D
            variant={settings.vibrationEnabled ? 'emerald' : 'cream'}
            size="sm"
            onClick={onToggleVibration}
          >
            {settings.vibrationEnabled ? 'روشن' : 'خاموش'}
          </Button3D>
        </div>

        {/* Visual Theme Selector */}
        <div className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3.5 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#3B2314]">نمای پس‌زمینه</div>
              <div className="text-xs text-[#6B4423]">انتخاب فضای بصری بازی</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button3D
              variant={settings.theme === 'cream' ? 'amber' : 'cream'}
              size="sm"
              onClick={() => onSetTheme('cream')}
            >
              کرم و طلایی
            </Button3D>
            <Button3D
              variant={settings.theme === 'bazaar' ? 'amber' : 'cream'}
              size="sm"
              onClick={() => onSetTheme('bazaar')}
            >
              بازار سنتی ایران
            </Button3D>
          </div>
        </div>

        {/* Offline & PWA Section */}
        <div className="rounded-2xl bg-white/85 border-2 border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isOnline
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {isOnline ? <Wifi className="w-5 h-5" /> : <WifiOff className="w-5 h-5" />}
            </div>
            <div>
              <div className="font-extrabold text-sm text-[#3B2314]">
                {isOnline ? 'وضعیت: آنلاین' : 'وضعیت: آفلاین'}
              </div>
              <div className="text-xs text-[#6B4423]">
                تمام مراحل در حافظه دستگاه ذخیره می‌شوند
              </div>
            </div>
          </div>
          <PWAInstallButton compact />
        </div>

        {/* Reset Progress */}
        <div className="rounded-2xl bg-rose-50/75 border-2 border-rose-200 p-3.5">
          {!confirmReset ? (
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-extrabold text-sm text-rose-900">
                  شروع مجدد پیشرفت
                </div>
                <div className="text-xs text-rose-700">
                  بازگشت به مرحله اول و صفر کردن امتیازات
                </div>
              </div>
              <Button3D
                variant="rose"
                size="sm"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw className="w-4 h-4" />
                <span>بازنشانی</span>
              </Button3D>
            </div>
          ) : (
            <div className="space-y-2.5 text-center">
              <p className="text-xs font-extrabold text-rose-900">
                آیا مطمئن هستید؟ تمام مراحل و سکه‌های شما به حالت اولیه بازمی‌گردد.
              </p>
              <div className="flex items-center justify-center gap-2">
                <Button3D
                  variant="rose"
                  size="sm"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    onClose();
                  }}
                >
                  بله، بازنشانی شود
                </Button3D>
                <Button3D
                  variant="cream"
                  size="sm"
                  onClick={() => setConfirmReset(false)}
                >
                  انصراف
                </Button3D>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
