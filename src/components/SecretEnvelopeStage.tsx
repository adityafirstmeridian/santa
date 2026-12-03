import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Bell, Eye, EyeOff, Maximize2, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import { playCardFlip, playSantaHoHoHo, playSleighBells } from '../utils/sound';
import {
  AMAZON_SEARCH_URL,
  FIRSTCRY_PRODUCT_URL,
  FLIPKART_PRODUCT_URL,
  ZEPTO_PRODUCT_URL
} from '../constants/stores';

export interface Hotspot {
  id: number;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
}

const SKETCH_HOTSPOTS: Hotspot[] = [
  {
    id: 1,
    xPercent: 28,
    yPercent: 32,
    title: 'Secret Hitler Base Box',
    detail: 'The iconic red party game box for 4 to 10 players — fast bluffing, hidden roles, and pure table drama.'
  },
  {
    id: 2,
    xPercent: 48,
    yPercent: 59,
    title: 'President & Chancellor Placards',
    detail: 'Tabletop wooden-style nameplates passed around every round to form a temporary government.'
  },
  {
    id: 3,
    xPercent: 35,
    yPercent: 80,
    title: 'Ja! / Nein & Policy Deck',
    detail: 'Secret ballot voting cards and kraft role envelopes included inside the standard edition.'
  }
];

interface SecretEnvelopeStageProps {
  isRevealed: boolean;
  onReveal: () => void;
  onReset: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onUnmuteAndPlaySanta: () => void;
}

export const SecretEnvelopeStage: React.FC<SecretEnvelopeStageProps> = ({
  isRevealed,
  onReveal,
  onReset,
  muted,
  onToggleMute,
  onUnmuteAndPlaySanta
}) => {
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspotId, setActiveHotspotId] = useState<number>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);

  const activeHotspot = SKETCH_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? SKETCH_HOTSPOTS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const handleHotspotClick = (id: number) => {
    setActiveHotspotId(id);
    playCardFlip(muted);
  };

  const handleRingSanta = () => {
    onUnmuteAndPlaySanta();
    playSantaHoHoHo(false);
    window.setTimeout(() => playSleighBells(false), 780);
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 500);
  };

  return (
    <section id="reveal" className="relative scroll-mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <span>Dossier Item 01</span>
          <span aria-hidden="true">·</span>
          <span>{isRevealed ? 'Unsealed' : 'Sealed for Santa'}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRingSanta}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#D92B2B] bg-white border border-[#D92B2B]/30 rounded-lg hover:bg-[#D92B2B]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92B2B] ${
              bellRinging ? 'animate-shake' : ''
            }`}
          >
            <Bell className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            <span>Santa Bells</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-900/12 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
          >
            {muted ? <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5" /> : <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />}
            <span>{muted ? 'Sound Off' : 'Sound On'}</span>
          </button>

          {isRevealed && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-900/12 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
            >
              <RotateCcw className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span>Reseal</span>
            </button>
          )}
        </div>
      </div>

      {!isRevealed ? (
        <button
          type="button"
          onClick={onReveal}
          className="group relative w-full text-left bg-[#E8D0A9] border border-zinc-900/15 rounded-2xl p-4 sm:p-8 shadow-sm hover:shadow-md active:scale-[0.99] sm:hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
        >
          <div className="relative overflow-hidden rounded-xl bg-[#DFC293] border border-zinc-900/12 p-5 sm:p-10 min-h-[300px] sm:min-h-[390px] flex flex-col justify-between">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 220"
              className="absolute inset-x-0 top-0 w-full h-28 sm:h-36 text-[#D2B07B] pointer-events-none"
              preserveAspectRatio="none"
            >
              <polygon points="0,0 600,0 300,195" fill="currentColor" opacity="0.72" />
              <polyline
                points="0,0 300,195 600,0"
                fill="none"
                stroke="#18181B"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
            </svg>

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-zinc-700">
                  Secret Role Assignment
                </p>
                <p className="font-display text-xl sm:text-3xl font-bold text-zinc-900 mt-1">
                  For Aditya&apos;s Secret Santa
                </p>
              </div>

              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#D92B2B] border-2 border-[#991B1B] shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <span className="font-display text-xs sm:text-sm font-bold text-amber-100 tracking-wide">
                  JA!
                </span>
              </div>
            </div>

            <div className="relative z-10 my-6 sm:my-8 flex flex-col items-center text-center">
              <div className="w-20 h-14 bg-[#FAF7F2] border border-zinc-900/20 rounded-md shadow-xs flex items-center justify-center mb-3.5 group-hover:rotate-[-3deg] transition-transform duration-200">
                <span className="font-display font-bold text-sm text-zinc-900 tracking-tight">
                  ja! / nein
                </span>
              </div>
              <p className="text-base sm:text-lg font-semibold text-zinc-900 max-w-sm">
                Tap anywhere on this envelope to reveal the exact gift Aditya wants.
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 mt-1.5">
                Includes sketch preview and instant Zepto, Flipkart, FirstCry &amp; Amazon links
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-zinc-900/12">
              <span className="font-mono text-xs text-zinc-700">
                4–10 Players · Party Board Game
              </span>
              <span className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold group-hover:bg-[#D92B2B] transition-colors whitespace-nowrap shrink-0">
                <span>Tap to Reveal Image</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>
      ) : (
        <div className="bg-white border border-zinc-900/12 rounded-2xl p-3.5 sm:p-5 shadow-sm">
          <div className="relative rounded-xl overflow-hidden bg-[#F2ECE1] border border-zinc-900/10">
            {!imageFailed ? (
              <img
                src="/assets/aistudio/Secret_Hitler_Game_Night_Sketch_1ca5f924.png"
                alt="Hand-drawn sketch of the Secret Hitler board game box, President and Chancellor placards, Policy, Ja, and Nein cards, and role envelopes on a wooden table"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="w-full h-auto aspect-[3/2] object-cover block"
              />
            ) : (
              <div className="w-full aspect-[3/2] flex flex-col items-center justify-center p-6 sm:p-8 text-center bg-gradient-to-br from-[#F2ECE1] to-[#E8D0A9]">
                <p className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                  Secret Hitler — Board Game Edition
                </p>
                <p className="text-sm text-zinc-700 mt-2 max-w-md">
                  Includes red collector box, President &amp; Chancellor nameplates, Ja!/Nein ballots, and secret role envelopes.
                </p>
              </div>
            )}

            {/* Revealed stamp */}
            <div
              aria-hidden="true"
              className="animate-stamp pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 border-2 border-[#D92B2B] bg-[#FAF7F2]/92 rounded-sm"
            >
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#D92B2B] uppercase">
                Wish Revealed
              </span>
            </div>

            {/* Interactive Hotspots with 44px touch target hitboxes */}
            {showHotspots &&
              !imageFailed &&
              SKETCH_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspotId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleHotspotClick(spot.id)}
                    aria-label={`Inspect ${spot.title}`}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center transition-transform duration-150 shadow-md ${
                        isSelected
                          ? 'bg-[#D92B2B] text-white scale-110 ring-2 ring-white'
                          : 'bg-zinc-900/90 text-amber-200 hover:scale-110'
                      }`}
                    >
                      {spot.id}
                    </span>
                  </button>
                );
              })}

            {/* Top-right image controls */}
            <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex items-center gap-1.5 sm:gap-2">
              {!imageFailed && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowHotspots((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[36px] sm:min-h-[34px] px-2.5 py-1.5 rounded-md bg-zinc-900/85 text-white text-xs font-medium hover:bg-zinc-900 transition-colors cursor-pointer backdrop-blur-xs whitespace-nowrap shrink-0"
                  >
                    {showHotspots ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showHotspots ? 'Hide Pins' : 'Show Pins'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-size sketch preview"
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-8 sm:h-8 rounded-md bg-zinc-900/85 text-white hover:bg-zinc-900 transition-colors cursor-pointer backdrop-blur-xs"
                  >
                    <Maximize2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Active Hotspot Inspector + Direct Store Quick Links */}
          <div className="mt-4 pt-4 border-t border-zinc-900/10 flex flex-col gap-4">
            {showHotspots && (
              <div className="bg-[#FAF7F2] rounded-xl p-3.5 border border-zinc-900/8">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D92B2B] font-semibold">
                  <span>Pin 0{activeHotspot.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>Included in Box</span>
                </div>
                <h3 className="font-display text-base font-bold text-zinc-900 mt-0.5">
                  {activeHotspot.title}
                </h3>
                <p className="text-sm text-zinc-600 mt-0.5 leading-relaxed">
                  {activeHotspot.detail}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <div>
                <p className="text-xs text-zinc-500">Item Requested by Aditya</p>
                <p className="font-display text-lg font-bold text-zinc-900">
                  Secret Hitler Strategy Party Board Game
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
                <a
                  href={ZEPTO_PRODUCT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                >
                  <span>Zepto</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={FLIPKART_PRODUCT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                >
                  <span>Flipkart</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={FIRSTCRY_PRODUCT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF7F2] text-zinc-900 border border-zinc-900/15 text-sm font-medium hover:bg-zinc-200/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                >
                  <span>FirstCry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={AMAZON_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF7F2] text-zinc-900 border border-zinc-900/15 text-sm font-medium hover:bg-zinc-200/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                >
                  <span>Amazon</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size Secret Hitler game night sketch"
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF7F2] rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 px-1">
              <p className="font-display text-sm sm:text-lg font-bold text-zinc-900 truncate">
                Aditya&apos;s Wishlist Sketch — Secret Hitler
              </p>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="w-11 h-11 rounded-lg bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src="/assets/aistudio/Secret_Hitler_Game_Night_Sketch_1ca5f924.png"
              alt="Full-size hand-drawn sketch of Secret Hitler board game"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[75vh] object-contain rounded-xl bg-[#F2ECE1]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
