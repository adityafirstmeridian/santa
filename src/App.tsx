import { useState } from 'react';
import { ArrowDown, ArrowUpRight, MailOpen, ShoppingBag, Sparkles, Vote } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SecretEnvelopeStage } from './components/SecretEnvelopeStage';
import { StoreRedirectHub } from './components/StoreRedirectHub';
import { JaNeinParliament } from './components/JaNeinParliament';
import { playEnvelopeSnap, playSleighBells } from './utils/sound';
import {
  AMAZON_SEARCH_URL,
  FIRSTCRY_PRODUCT_URL,
  FLIPKART_PRODUCT_URL,
  ZEPTO_PRODUCT_URL
} from './constants/stores';

const GAME_SPECS = [
  { label: 'Ideal Group Size', value: '4–10 Players' },
  { label: 'Round Duration', value: '45 Minutes' },
  { label: 'Preferred Edition', value: 'Board & Cards' },
  { label: 'Fastest Dispatch', value: '10 Mins (Zepto)' }
];

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lastVisitedStore, setLastVisitedStore] = useState<string | null>(null);

  const handleReveal = () => {
    setIsRevealed(true);
    playEnvelopeSnap(muted);
    playSleighBells(muted);
  };

  const handleReset = () => {
    setIsRevealed(false);
    playEnvelopeSnap(muted);
  };

  const handleNavbarReveal = () => {
    handleReveal();
    const el = document.getElementById('reveal');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#18181B] overflow-x-hidden pb-20 md:pb-0">
      <Navbar isRevealed={isRevealed} onRevealClick={handleNavbarReveal} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
        {/* Hero Split */}
        <section id="briefing" className="py-7 sm:py-14 lg:py-16 scroll-mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-600 mb-3 sm:mb-4">
                <span>Secret Santa 2026</span>
                <span aria-hidden="true">·</span>
                <span>Recipient: Aditya</span>
                <span aria-hidden="true">·</span>
                <span>Wishlist #01</span>
              </div>

              <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-zinc-900 text-balance">
                Your Secret Santa Mission: Upgrade Game Night.
              </h1>

              <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-zinc-600 leading-relaxed max-w-prose">
                Hey Santa — it&apos;s <strong className="text-zinc-900 font-semibold">Aditya</strong>. If you drew my name and want a guaranteed hit for the whole crew, open the secret envelope to see the exact board game on my wishlist, complete with direct links to Zepto, Flipkart, FirstCry, and Amazon.
              </p>

              <div className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                {!isRevealed ? (
                  <button
                    type="button"
                    onClick={handleReveal}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-3 rounded-xl bg-[#D92B2B] text-white text-sm sm:text-base font-semibold hover:bg-[#B82020] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                  >
                    <MailOpen className="w-4 h-4" />
                    <span>Reveal Aditya&apos;s Gift</span>
                  </button>
                ) : (
                  <a
                    href={ZEPTO_PRODUCT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setLastVisitedStore('Zepto')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-3 rounded-xl bg-[#D92B2B] text-white text-sm sm:text-base font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                  >
                    <span>Redirect to Zepto</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <a
                  href="#stores"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[48px] sm:min-h-[44px] px-4 py-3 rounded-xl bg-white border border-zinc-900/15 text-zinc-900 text-sm sm:text-base font-medium hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                >
                  <span>Compare All Stores</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SecretEnvelopeStage
                isRevealed={isRevealed}
                onReveal={handleReveal}
                onReset={handleReset}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
                onUnmuteAndPlaySanta={() => setMuted(false)}
              />
            </div>
          </div>

          {/* Full-width 4-Column Spec Strip below Hero Split */}
          <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-900/12 rounded-2xl bg-white divide-x divide-y lg:divide-y-0 divide-zinc-900/10 overflow-hidden">
            {GAME_SPECS.map((spec) => (
              <div key={spec.label} className="p-4 sm:p-6">
                <p className="text-[11px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider">
                  {spec.label}
                </p>
                <p className="font-display text-lg sm:text-2xl font-bold text-zinc-900 mt-1 tabular-nums">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Storefront Redirects & Random Policy Deck */}
        <StoreRedirectHub
          muted={muted}
          onStoreVisit={(storeName) => setLastVisitedStore(storeName)}
        />

        {/* Interactive Ja! / Nein Vote & Gift Tag Builder */}
        <JaNeinParliament muted={muted} lastVisitedStore={lastVisitedStore} />
      </main>

      <footer className="border-t border-zinc-900/10 bg-[#F2ECE1]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-600">
          <p>
            Compiled by <span className="font-semibold text-zinc-900">Aditya</span> for Secret Santa 2026 · See you at game night.
          </p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a
              href={ZEPTO_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors py-1"
            >
              Zepto
            </a>
            <a
              href={FLIPKART_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors py-1"
            >
              Flipkart
            </a>
            <a
              href={FIRSTCRY_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors py-1"
            >
              FirstCry
            </a>
            <a
              href={AMAZON_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors py-1"
            >
              Amazon
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Thumb-Zone Bottom Bar (<=15% viewport height, md:hidden) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-zinc-900/12 px-2 py-1.5"
      >
        <div className="grid grid-cols-4 gap-1 items-center">
          <a
            href="#reveal"
            onClick={() => {
              if (!isRevealed) handleReveal();
            }}
            className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-[11px] font-medium mt-0.5">Gift</span>
          </a>

          <a
            href="#stores"
            className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-[11px] font-medium mt-0.5">Stores</span>
          </a>

          <a
            href="#parliament"
            className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
          >
            <Vote className="w-4 h-4" />
            <span className="text-[11px] font-medium mt-0.5">Vote</span>
          </a>

          <a
            href={ZEPTO_PRODUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setLastVisitedStore('Zepto')}
            className="flex flex-col items-center justify-center min-h-[46px] rounded-lg bg-[#D92B2B] text-white font-semibold hover:bg-[#B82020] transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
            <span className="text-[11px] font-semibold mt-0.5">Zepto</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
