import React from 'react';
import { Shirt } from 'lucide-react';

export const FestiveDressCodeCard: React.FC = () => {
  return (
    <section id="dress-code" className="mt-8 sm:mt-12 scroll-mt-6">
      <div className="bg-gradient-to-br from-[#143825] via-[#1B4D3E] to-[#0D281B] text-white rounded-2xl p-5 sm:p-7 shadow-lg border border-emerald-900/40 relative overflow-hidden">
        {/* Background festive glow using exact color swatches */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#990000]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -top-10 w-48 h-48 bg-[#143825]/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-amber-300 uppercase mb-2">
            <Shirt className="w-4 h-4 text-amber-300" />
            <span>Festive Dress Code</span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2 flex-wrap">
            <span>Wear the Christmas Colours!</span>
            <span className="inline-flex items-center gap-1 text-base">
              ❤️ 💚
            </span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
            Let&apos;s fill the office with festive vibes! Dress up in any shades of <strong className="text-amber-200 font-semibold">Red or Green</strong> matching our official palette.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-[#990000]/30 backdrop-blur-xs rounded-xl p-3.5 border border-red-500/30">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-200 uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#990000]" />
                <span>Red & Burgundy Shades</span>
              </div>
              <p className="text-sm font-medium text-white mt-1">
                Maroon, Burgundy, Wine, Crimson
              </p>
            </div>

            <div className="bg-[#143825]/60 backdrop-blur-xs rounded-xl p-3.5 border border-emerald-500/30">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-200 uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#143825] border border-emerald-400" />
                <span>Forest Green Shades</span>
              </div>
              <p className="text-sm font-medium text-white mt-1">
                Classic Forest Green, Emerald, Pine
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
