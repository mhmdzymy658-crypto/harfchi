import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';
import { Button3D } from './Button3D';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button3D
        variant="sky"
        size={compact ? 'sm' : 'md'}
        onClick={() => {
          install();
        }}
        title="نصب بازی روی گوشی یا دسکتاپ"
      >
        <Download className="w-4 h-4" />
        <span>{compact ? 'نصب' : 'نصب آفلاین حرفچی'}</span>
      </Button3D>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button3D
          variant="cream"
          size={compact ? 'sm' : 'md'}
          onClick={() => setShowIOSGuide(true)}
        >
          <Smartphone className="w-4 h-4 text-amber-700" />
          <span>{compact ? 'نصب آیفون' : 'افزودن به صفحه اصلی'}</span>
        </Button3D>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#FFFDF7] border-2 border-amber-300 p-6 shadow-2xl text-right">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-extrabold text-[#451A03]">
                  نصب حرفچی در آیفون و آیپد
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-xl bg-amber-100 text-amber-900 hover:bg-amber-200 cursor-pointer"
                  aria-label="بستن"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-2.5 text-sm text-[#5C3A21] leading-relaxed list-decimal list-inside">
                <li>
                  در مرورگر Safari دکمه <strong>اشتراک‌گذاری (Share)</strong> را بزنید.
                </li>
                <li>
                  صفحه را به پایین بکشید و گزینه{' '}
                  <strong>Add to Home Screen</strong> را انتخاب کنید.
                </li>
                <li>
                  پس از نصب، حرفچی بدون نیاز به اینترنت اجرا می‌شود.
                </li>
              </ol>
              <div className="mt-5">
                <Button3D
                  variant="amber"
                  className="w-full"
                  onClick={() => setShowIOSGuide(false)}
                >
                  متوجه شدم
                </Button3D>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-3 left-3 z-40 flex items-center gap-2 rounded-2xl bg-amber-900/95 border border-amber-400/60 px-3.5 py-2 text-xs font-bold text-amber-100 shadow-lg">
      <WifiOff className="w-4 h-4 text-amber-300 shrink-0" />
      <span>حالت آفلاین · بازی بدون اینترنت فعال است</span>
    </div>
  );
};
