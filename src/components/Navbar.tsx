import React from 'react';
import { ZEPTO_PRODUCT_URL } from '../constants/stores';

interface NavbarProps {
  isRevealed: boolean;
  onRevealClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isRevealed, onRevealClick }) => {
  return (
    <header className="relative md:sticky md:top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-zinc-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92B2B] rounded-sm"
        >
          Aditya&apos;s Wishlist
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#briefing"
            className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            The Briefing
          </a>
          <a
            href="#reveal"
            className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Gift Reveal
          </a>
          <a
            href="#stores"
            className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Where to Buy
          </a>
          <a
            href="#parliament"
            className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ja or Nein
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          {isRevealed ? (
            <a
              href={ZEPTO_PRODUCT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-[#D92B2B] rounded-lg hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
            >
              Buy on Zepto
            </a>
          ) : (
            <button
              type="button"
              onClick={onRevealClick}
              className="inline-flex items-center justify-center min-h-[40px] px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
            >
              Open Envelope
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
