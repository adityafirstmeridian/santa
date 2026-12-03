import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { playCardFlip, playJaFanfare } from '../utils/sound';

interface ProductTeamShowcaseProps {
  muted: boolean;
}

const PRODUCT_PILLARS = [
  {
    index: '01',
    title: 'Zero Gift Guesswork',
    detail: 'Every colleague’s exact wish, high-res preview, and interactive item pins in one place.'
  },
  {
    index: '02',
    title: '1-Tap Store Redirects',
    detail: 'Jump straight to Zepto, Flipkart, FirstCry, Secret Alchemist, or Amazon without hunting.'
  },
  {
    index: '03',
    title: 'Live Holiday Audio',
    detail: 'Festive Jingle Bells soundtrack and Santa Ho-Ho-Ho greeting with instant Stop control.'
  },
  {
    index: '04',
    title: 'Secret Ballot Gift Notes',
    detail: 'Vote Ja! or Nein and copy a ready-to-paste holiday message for your delivery box.'
  }
];

export const ProductTeamShowcase: React.FC<ProductTeamShowcaseProps> = ({ muted }) => {
  const [cheerCount, setCheerCount] = useState(0);
  const [bursting, setBursting] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleSendCheer = () => {
    const next = cheerCount + 1;
    setCheerCount(next);
    setBursting(true);
    if (next % 3 === 0) {
      playJaFanfare(muted);
    } else {
      playCardFlip(muted);
    }
    window.setTimeout(() => setBursting(false), 600);
  };

  return (
    <section
      id="product-team"
      aria-label="Crafted by FirstMeridian Product Team"
      className="py-10 sm:py-14 border-t border-zinc-900/10 scroll-mt-6"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2B0C57] via-[#1C2363] to-[#004C97] text-white p-6 sm:p-10 shadow-lg">
        {/* Subtle festive drifting flakes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
          <span className="animate-snow absolute top-0 left-[12%] text-amber-200 text-sm" style={{ animationDelay: '0s' }}>✦</span>
          <span className="animate-snow absolute top-0 left-[34%] text-white text-xs" style={{ animationDelay: '1.8s' }}>❄</span>
          <span className="animate-snow absolute top-0 left-[62%] text-amber-200 text-xs" style={{ animationDelay: '3.2s' }}>✦</span>
          <span className="animate-snow absolute top-0 left-[84%] text-white text-sm" style={{ animationDelay: '4.6s' }}>❄</span>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 pb-7 sm:pb-8 border-b border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            {!logoError ? (
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm shrink-0 self-start sm:self-auto">
                <img
                  src="/assets/aistudio/FirstMeridian_Corporate_Logo_d819fc6d.png"
                  alt="FirstMeridian — Building Partnerships, Creating Value"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-11 sm:h-14 w-auto object-contain block"
                />
              </div>
            ) : (
              <div className="bg-white text-[#3E1078] rounded-2xl px-4 py-3 font-display font-bold text-lg shrink-0 self-start">
                FirstMeridian
              </div>
            )}

            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-amber-200 font-semibold">
                Special Holiday Build · FirstMeridian Product Team
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1 text-balance">
                Made with Festive Craft by the FirstMeridian Product Team.
              </h2>
              <p className="text-sm sm:text-base text-indigo-100/90 mt-2 leading-relaxed">
                Building partnerships, creating value — and turning this year&apos;s Secret Santa exchange into an interactive, one-tap gift experience for the whole crew.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSendCheer}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#D92B2B] hover:bg-[#B82020] active:scale-[0.97] text-white text-sm sm:text-base font-semibold shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C2363] focus-visible:ring-amber-300 ${
                bursting ? 'scale-105' : ''
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>
                {cheerCount === 0 ? 'Send Cheer to Product Team' : `Holiday Cheer Sent (${cheerCount})`}
              </span>
            </button>
            <p className="text-xs text-indigo-100/80 sm:text-right">
              {cheerCount > 0
                ? 'Thanks for cheering on the Product Team!'
                : 'Tap to drop some holiday cheer for the builders'}
            </p>
          </div>
        </div>

        {/* 4-Column Product Team Pillars */}
        <div className="relative z-10 mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCT_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 backdrop-blur-xs"
            >
              <span className="font-mono text-xs font-semibold text-amber-200">
                {pillar.index}.
              </span>
              <h3 className="font-display text-lg font-bold text-white mt-1">
                {pillar.title}
              </h3>
              <p className="text-sm text-indigo-100/85 mt-1.5 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
