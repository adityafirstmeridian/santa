import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Bell, Eye, EyeOff, Gift, HelpCircle, Layers, Lock, Maximize2, RotateCcw, Shuffle, Sparkles, Square, Unlock, Volume2, X } from 'lucide-react';
import { playCardFlip, playSantaHoHoHo } from '../utils/sound';
import { RecipientWishlist } from '../data/wishlists';

interface SecretEnvelopeStageProps {
  person: RecipientWishlist;
  isRevealed: boolean;
  onReveal: () => void;
  onReset: () => void;
  muted: boolean;
  isJinglePlaying: boolean;
  onToggleJingle: () => void;
  onUnmuteAndPlaySanta: () => void;
}

export const SecretEnvelopeStage: React.FC<SecretEnvelopeStageProps> = ({
  person,
  isRevealed,
  onReveal,
  onReset,
  muted,
  isJinglePlaying,
  onToggleJingle,
  onUnmuteAndPlaySanta
}) => {
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspotId, setActiveHotspotId] = useState<number>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [bellRinging, setBellRinging] = useState(false);
  const [funnyIdeaIdx, setFunnyIdeaIdx] = useState(0);
  const [subWishIdx, setSubWishIdx] = useState(0);
  const [wishUnlocked, setWishUnlocked] = useState(false);

  useEffect(() => {
    setActiveHotspotId(1);
    setImageFailed(false);
    setFunnyIdeaIdx(0);
    setSubWishIdx(0);
    setWishUnlocked(false);
  }, [person.id]);

  const subWishes = person.subWishes ?? [];
  const hasMultipleWishes = subWishes.length > 1;
  const currentWish = hasMultipleWishes ? subWishes[subWishIdx % subWishes.length] : null;

  const displayImageSrc = currentWish ? currentWish.imageSrc : person.imageSrc;
  const displayImageAlt = currentWish ? currentWish.imageAlt : person.imageAlt;
  const displayTitle = currentWish ? currentWish.title : person.itemTitle;
  const displaySubtitle = currentWish ? currentWish.subtitle : person.itemSubtitle;
  const displayHotspots = currentWish ? currentWish.hotspots : person.hotspots;
  const displayUrl = currentWish ? currentWish.url : person.primaryStoreUrl;
  const displayStoreName = currentWish ? currentWish.storeName : person.primaryStoreLabel;
  const displayStores = currentWish && currentWish.stores ? currentWish.stores : person.stores;

  const activeHotspot = displayHotspots.find((h) => h.id === activeHotspotId) ?? displayHotspots[0];
  const funnyIdeas = person.funnyIdeas ?? [];
  const activeFunnyIdea = funnyIdeas[funnyIdeaIdx % Math.max(funnyIdeas.length, 1)];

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

  const handleNextFunnyIdea = () => {
    if (funnyIdeas.length === 0) return;
    setFunnyIdeaIdx((idx) => (idx + 1) % funnyIdeas.length);
    playCardFlip(muted);
  };

  const handleSwitchSubWish = (idx: number) => {
    setSubWishIdx(idx);
    setActiveHotspotId(1);
    setImageFailed(false);
    playCardFlip(muted);
  };

  const handleRingSanta = () => {
    onUnmuteAndPlaySanta();
    playSantaHoHoHo(false);
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 500);
  };

  const handleUnlockWish = () => {
    setWishUnlocked(true);
    playCardFlip(muted);
  };

  return (
    <section id="reveal" className="relative scroll-mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
          <span>Recipient: {person.shortName}</span>
          <span aria-hidden="true">·</span>
          <span>
            {isRevealed
              ? person.isUndecided
                ? 'Undecided Mode'
                : hasMultipleWishes
                  ? `Wish Option ${(subWishIdx % subWishes.length) + 1} of ${subWishes.length}`
                  : 'Unsealed'
              : 'Sealed for Santa'}
          </span>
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
            <span>Santa Ho-Ho-Ho</span>
          </button>

          <button
            type="button"
            onClick={onToggleJingle}
            aria-label={isJinglePlaying ? 'Stop Jingle Bells sound' : 'Play Jingle Bells sound'}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
              isJinglePlaying
                ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                : 'bg-white text-zinc-800 border border-zinc-900/15 hover:bg-zinc-100'
            }`}
          >
            {isJinglePlaying ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Jingle</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span>Play Jingle</span>
              </>
            )}
          </button>

          {isRevealed && (
            <button
              type="button"
              onClick={() => {
                onReset();
                setWishUnlocked(false);
              }}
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
                  For {person.name}&apos;s Secret Santa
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
                Tap anywhere on this envelope to reveal {person.shortName}&apos;s wishlist.
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 mt-1.5 max-w-md">
                {person.envelopeSubtitle}
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-zinc-900/12">
              <span className="font-mono text-xs text-zinc-700">
                {person.envelopeBadge}
              </span>
              <span className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold group-hover:bg-[#D92B2B] transition-colors whitespace-nowrap shrink-0">
                <span>Tap to Reveal Wish</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>
      ) : person.isUndecided ? (
        /* Undecided Colleague Mystery Tease Card */
        <div className="bg-white border border-zinc-900/12 rounded-2xl p-4 sm:p-6 shadow-sm">
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#F6EBDA] via-[#FAF7F2] to-[#E8D0A9] border border-zinc-900/12 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="animate-stamp inline-block px-2.5 py-1 border-2 border-[#D92B2B] bg-white rounded-sm">
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#D92B2B] uppercase">
                  Still Undecided · Zero Hints
                </span>
              </div>

              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-2xl bg-[#3E1078] text-amber-200 flex items-center justify-center shrink-0 shadow-xs"
              >
                <HelpCircle className="w-6 h-6" />
              </div>
            </div>

            <div className="mt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#3E1078] font-semibold">
                Official Wishlist Verdict
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 mt-1 text-balance">
                &ldquo;I haven&apos;t decided anything — give me anything!&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-zinc-700 mt-2.5 leading-relaxed">
                {person.teaseRoast}
              </p>
            </div>

            {/* Interactive Funny Gift Idea Roulette */}
            {activeFunnyIdea && (
              <div className="mt-6 rounded-2xl bg-white border-2 border-[#D92B2B]/25 p-4 sm:p-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500">
                  <span>
                    Funny Tease Idea 0{(funnyIdeaIdx % funnyIdeas.length) + 1} / 0{funnyIdeas.length}
                  </span>
                  <span className="text-[#D92B2B] font-semibold">Recommended Gag Pick</span>
                </div>

                <h4 className="font-display text-xl font-bold text-zinc-900 mt-1.5">
                  {activeFunnyIdea.title}
                </h4>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                  {activeFunnyIdea.roast}
                </p>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleNextFunnyIdea}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span>Spin Another Funny Idea</span>
                  </button>

                  <a
                    href={activeFunnyIdea.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Buy on {activeFunnyIdea.storeName}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-zinc-900/10 flex flex-col gap-3">
            <div>
              <p className="text-xs text-zinc-500">Quick Surprise Links for {person.name}</p>
              <p className="font-display text-lg font-bold text-zinc-900">
                Surprise Snacks, Gag Mugs &amp; Emergency Gifts
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
              {person.stores.map((store, idx) => (
                <a
                  key={store.id}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                    idx === 0
                      ? 'bg-[#D92B2B] text-white font-semibold hover:bg-[#B82020] focus-visible:ring-[#D92B2B]'
                      : idx === 1
                        ? 'bg-zinc-900 text-white font-medium hover:bg-zinc-800 focus-visible:ring-zinc-900'
                        : 'bg-[#FAF7F2] text-zinc-900 border border-zinc-900/15 font-medium hover:bg-zinc-200/60 focus-visible:ring-zinc-900'
                  }`}
                >
                  <span>{store.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : !wishUnlocked ? (
        /* Animated Confidential Curtain / Magic Gift Box Concealment */
        <div className="bg-white border-2 border-[#3E1078]/20 rounded-2xl p-6 sm:p-10 shadow-md text-center">
          <div className="max-w-md mx-auto py-6 sm:py-8 flex flex-col items-center">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#3E1078] to-[#004C97] text-amber-200 flex items-center justify-center shadow-lg animate-gift-bounce mb-6">
              <Gift className="w-10 h-10" />
            </div>

            <div className="animate-pulse-glow inline-block px-3 py-1 rounded-full bg-[#D92B2B]/10 border border-[#D92B2B]/20 text-[#D92B2B] text-xs font-mono font-bold uppercase tracking-wider mb-2">
              Confidential Wishlist · Protected by Santa
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900">
              {person.name}&apos;s Wish is Hidden!
            </h3>

            <p className="text-sm sm:text-base text-zinc-600 mt-2 leading-relaxed">
              To keep matches secret from prying eyes, click the magical box below to break the seal and view the wishlist.
            </p>

            <button
              type="button"
              onClick={handleUnlockWish}
              className="mt-7 inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#D92B2B] hover:bg-[#B82020] active:scale-[0.98] text-white text-base font-bold shadow-lg shadow-[#D92B2B]/25 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D92B2B]/30"
            >
              <Unlock className="w-5 h-5" />
              <span>Tap to Open &amp; Reveal Wish</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-zinc-900/12 rounded-2xl p-3.5 sm:p-5 shadow-sm">
          {/* Multi-Wish Switcher Tabs if person has multiple options */}
          {hasMultipleWishes && (
            <div className="mb-4 p-1.5 bg-[#FAF7F2] border border-zinc-900/10 rounded-xl flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold text-zinc-500">
                <Layers className="w-3.5 h-3.5 text-[#D92B2B]" />
                <span>Switch Wish:</span>
              </div>
              {subWishes.map((wish, idx) => {
                const isSelected = (subWishIdx % subWishes.length) === idx;
                return (
                  <button
                    key={wish.id}
                    type="button"
                    onClick={() => handleSwitchSubWish(idx)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#D92B2B] text-white shadow-xs'
                        : 'bg-white text-zinc-700 border border-zinc-900/15 hover:bg-zinc-100'
                    }`}
                  >
                    Option {idx + 1}: {wish.title.split(' ')[0]} {wish.title.split(' ')[1] || ''}
                  </button>
                );
              })}
            </div>
          )}

          <div
            className={`relative rounded-xl overflow-hidden border border-zinc-900/10 flex items-center justify-center min-h-[260px] ${person.imageBackdropClass}`}
          >
            {!imageFailed ? (
              <div className="relative inline-block max-w-full">
                <img
                  src={displayImageSrc}
                  alt={displayImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="max-h-[460px] w-auto max-w-full h-auto block mx-auto object-contain"
                />

                {/* Interactive Hotspots pinned directly on the rendered image box */}
                {showHotspots &&
                  displayHotspots.map((spot) => {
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
              </div>
            ) : (
              <div className="w-full aspect-[3/2] flex flex-col items-center justify-center p-6 sm:p-8 text-center bg-gradient-to-br from-[#F2ECE1] to-[#E8D0A9]">
                <p className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
                  {displayTitle}
                </p>
                <p className="text-sm text-zinc-700 mt-2 max-w-md">
                  {displaySubtitle}
                </p>
              </div>
            )}

            {/* Revealed stamp */}
            <div
              aria-hidden="true"
              className="animate-stamp pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 border-2 border-[#D92B2B] bg-[#FAF7F2]/92 rounded-sm"
            >
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#D92B2B] uppercase">
                {hasMultipleWishes ? `Option ${(subWishIdx % subWishes.length) + 1} Revealed` : 'Wish Revealed'}
              </span>
            </div>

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
                    aria-label="Open full-size wish preview"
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
            {showHotspots && activeHotspot && (
              <div className="bg-[#FAF7F2] rounded-xl p-3.5 border border-zinc-900/8">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D92B2B] font-semibold">
                  <span>Pin 0{activeHotspot.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>Wishlist Highlight</span>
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
                <p className="text-xs text-zinc-500">Item Requested by {person.name}</p>
                <p className="font-display text-lg font-bold text-zinc-900">
                  {displayTitle}
                </p>
                <p className="text-xs text-zinc-600 mt-0.5">
                  {displaySubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={displayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                >
                  <span>Buy on {displayStoreName}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {displayStores.map((store) => (
                  <a
                    key={store.id}
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#FAF7F2] text-zinc-900 border border-zinc-900/15 text-sm font-medium hover:bg-zinc-200/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                  >
                    <span>{store.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && !person.isUndecided && wishUnlocked && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size preview of ${person.name}'s wish`}
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF7F2] rounded-2xl p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 px-1">
              <p className="font-display text-sm sm:text-lg font-bold text-zinc-900 truncate">
                {person.name}&apos;s Wish — {displayTitle}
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
              src={displayImageSrc}
              alt={displayImageAlt}
              referrerPolicy="no-referrer"
              className={`w-full h-auto max-h-[75vh] object-contain rounded-xl ${person.imageBackdropClass}`}
            />
          </div>
        </div>
      )}
    </section>
  );
};
