import React from 'react';

export const AnnouncementTicker: React.FC = () => {
  return (
    <div className="bg-[#143825] text-white overflow-hidden py-2.5 px-4 shadow-inner relative z-50 border-b border-[#0D281B]">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2.5 mx-auto sm:mx-0">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-display font-bold text-sm sm:text-base text-white tracking-wide">
            Let&apos;s Celebrate Together! 🎄
          </span>
        </div>
        <div className="font-mono text-xs sm:text-sm font-semibold text-amber-200 tracking-wider">
          Wednesday, 16th December 2026 | 4:00 PM
        </div>
      </div>
    </div>
  );
};
