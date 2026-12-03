import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Shuffle } from 'lucide-react';
import { playCardFlip } from '../utils/sound';
import { RecipientWishlist } from '../data/wishlists';

interface StoreRedirectHubProps {
  person: RecipientWishlist;
  muted: boolean;
  onStoreVisit?: (storeName: string) => void;
}

export const StoreRedirectHub: React.FC<StoreRedirectHubProps> = ({ person, muted, onStoreVisit }) => {
  const [drawnStoreId, setDrawnStoreId] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [copiedQuery, setCopiedQuery] = useState(false);

  useEffect(() => {
    setDrawnStoreId(null);
    setCopiedQuery(false);
  }, [person.id]);

  const handleDrawPolicyCard = () => {
    if (isDrawing) return;
    setIsDrawing(true);
    playCardFlip(muted);

    window.setTimeout(() => {
      const pool = person.stores.map((s) => s.id);
      const nextPool = pool.length > 1 ? pool.filter((id) => id !== drawnStoreId) : pool;
      const picked = nextPool[Math.floor(Math.random() * nextPool.length)];
      setDrawnStoreId(picked);
      setIsDrawing(false);
      playCardFlip(muted);
    }, 260);
  };

  const handleCopySearchTerm = async () => {
    try {
      await navigator.clipboard.writeText(person.copyTerm);
      setCopiedQuery(true);
      window.setTimeout(() => setCopiedQuery(false), 2000);
    } catch {
      setCopiedQuery(false);
    }
  };

  const drawnStore = person.stores.find((s) => s.id === drawnStoreId) ?? null;

  return (
    <section id="stores" className="py-10 sm:py-16 border-t border-zinc-900/10 scroll-mt-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-7 sm:mb-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-2">
            <span>02. Storefront Redirects</span>
            <span aria-hidden="true">·</span>
            <span>For {person.name}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
            Where to buy {person.shortName}&apos;s gift.
          </h2>
          <p className="text-zinc-600 mt-2 text-sm sm:text-base leading-relaxed">
            {person.id === 'naveen'
              ? 'Order chakhna, ice, and party snacks in 10 minutes via Zepto or Blinkit, and check local Black Label availability (21+ where applicable) alongside local smoke pickup.'
              : `Tap any link below to redirect straight to ${person.shortName}'s requested item in a new tab.`}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleDrawPolicyCard}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
          >
            <Shuffle className="w-4 h-4" />
            <span>{isDrawing ? 'Shuffling...' : 'Draw Store Card'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopySearchTerm}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-white text-zinc-800 border border-zinc-900/15 text-sm font-medium hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
          >
            {copiedQuery ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
            <span>{copiedQuery ? 'Copied Item' : 'Copy Item Name'}</span>
          </button>
        </div>
      </div>

      {/* Policy Card Draw Result */}
      {drawnStore && (
        <div className="mb-6 sm:mb-8 rounded-2xl bg-[#F2ECE1] border border-zinc-900/15 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#D92B2B] font-semibold">
              Random Policy Verdict
            </p>
            <p className="font-display text-lg sm:text-xl font-bold text-zinc-900 mt-1">
              {drawnStore.drawReason}
            </p>
          </div>
          <a
            href={drawnStore.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onStoreVisit?.(drawnStore.name)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
          >
            <span>{drawnStore.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}

      {/* Storefront Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {person.stores.map((store) => {
          const isDrawn = drawnStoreId === store.id;
          return (
            <div
              key={store.id}
              className={`flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                store.featured || isDrawn
                  ? 'bg-white border-2 border-[#D92B2B] shadow-sm'
                  : 'bg-white border border-zinc-900/12 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500">
                  <span>{store.speedLabel}</span>
                  {(store.featured || isDrawn) && (
                    <span className="text-[#D92B2B] font-semibold">
                      {isDrawn ? 'Drawn Pick' : 'Top Pick'}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-zinc-900 mt-2">
                  {store.name}
                </h3>

                <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
                  {store.description}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 pt-4 border-t border-zinc-900/8">
                <a
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onStoreVisit?.(store.name)}
                  className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                    store.featured || isDrawn
                      ? 'bg-[#D92B2B] text-white hover:bg-[#B82020] focus-visible:ring-[#D92B2B]'
                      : 'bg-zinc-900 text-white hover:bg-zinc-800 focus-visible:ring-zinc-900'
                  }`}
                >
                  <span>{store.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
