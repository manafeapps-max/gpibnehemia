import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  useBodyScrollLock(showIOSGuide);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    if (variant === 'card') {
      return (
        <button
          type="button"
          onClick={install}
          className="w-full min-h-[52px] px-5 rounded-lg flex items-center justify-between font-semibold text-[16px] transition-transform active:scale-[0.99] cursor-pointer"
          style={{ backgroundColor: 'var(--aksen)', color: 'var(--aksen-fg)' }}
        >
          <span className="flex items-center gap-3">
            <Download className="w-5 h-5" aria-hidden="true" />
            Pasang Aplikasi GPIB Nehemia
          </span>
          <span className="text-[13px] opacity-85">Siap offline</span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg text-[14px] font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
        style={{ backgroundColor: 'var(--aksen)', color: 'var(--aksen-fg)' }}
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>Pasang Aplikasi</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'card'
              ? 'w-full min-h-[52px] px-5 rounded-lg border border-[#1C1A17] flex items-center justify-between font-semibold text-[16px] text-[#1C1A17] cursor-pointer'
              : 'inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-[#D3C9B6] bg-[#FBF8F2] text-[13px] font-semibold text-[#1C1A17] whitespace-nowrap shrink-0 cursor-pointer'
          }
        >
          <span className="flex items-center gap-2">
            <Share className="w-4 h-4" aria-hidden="true" />
            <span>Pasang di iPhone / iPad</span>
          </span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1A17]/60 p-4 overscroll-contain"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
          >
            <div className="w-full max-w-md rounded-2xl bg-[#FBF8F2] border border-[#DDD5C6] p-6 text-[#1C1A17] shadow-xl">
              <div className="flex items-center justify-between">
                <h3 id="ios-install-title" className="font-display text-[24px] font-medium">
                  Pasang di Layar Utama
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Tutup panduan"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-[#EAE2D2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="mt-3 text-[15px] text-[#615A50]">
                Agar Jadwal Ibadah dan Renungan Harian dapat dibuka langsung seperti aplikasi dan tetap terbaca tanpa sinyal:
              </p>
              <ol className="mt-4 space-y-3 text-[15px]">
                <li className="flex gap-3">
                  <span className="font-display text-[20px] font-medium tabular-nums">1.</span>
                  <span>
                    Ketuk tombol <strong>Bagikan (Share)</strong> pada bilah Safari di bawah layar.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-[20px] font-medium tabular-nums">2.</span>
                  <span>
                    Gulir ke bawah lalu pilih <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-[20px] font-medium tabular-nums">3.</span>
                  <span>
                    Ketuk <strong>Tambah</strong> di sudut kanan atas.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full min-h-[48px] rounded-lg font-semibold text-[16px] cursor-pointer"
                style={{ backgroundColor: 'var(--aksen)', color: 'var(--aksen-fg)' }}
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
