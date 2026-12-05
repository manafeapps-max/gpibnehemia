import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#1C1A17] text-[#F3EEE4] border border-[#4A443B] px-4 py-2 text-[13px] font-medium shadow-lg whitespace-nowrap"
    >
      <WifiOff className="w-4 h-4 text-[#E2A86B]" aria-hidden="true" />
      <span>Mode Offline — Data tersimpan di perangkat ditampilkan</span>
    </div>
  );
};
