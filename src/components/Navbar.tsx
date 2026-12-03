import React, { useState } from 'react';
import { RecipientWishlist } from '../data/wishlists';

interface NavbarProps {
  person: RecipientWishlist | null;
  isRevealed: boolean;
  onRevealClick: () => void;
  onSelectPromptClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  person,
  isRevealed,
  onRevealClick,
  onSelectPromptClick
}) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          aria-label="FirstMeridian Secret Santa Home"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E1078] rounded-sm"
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/FirstMeridian_Corporate_Logo_d819fc6d.png"
              alt="FirstMeridian Business Services"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 sm:h-11 w-auto max-w-[165px] sm:max-w-[210px] object-contain block"
            />
          ) : (
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#3E1078] whitespace-nowrap">
              FirstMeridian
            </span>
          )}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <a
            href="#briefing"
            className="hover:text-[#3E1078] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Choose Santa
          </a>
          <a
            href="#reveal"
            className="hover:text-[#3E1078] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {person ? 'Gift Reveal' : 'Team Roster'}
          </a>
          {person ? (
            <>
              <a
                href="#stores"
                className="hover:text-[#3E1078] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Where to Buy
              </a>
              <a
                href="#parliament"
                className="hover:text-[#3E1078] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Ja or Nein
              </a>
            </>
          ) : (
            <a
              href="#product-team"
              className="hover:text-[#3E1078] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Product Team
            </a>
          )}
        </nav>

        <div className="flex items-center shrink-0">
          {!person ? (
            <button
              type="button"
              onClick={onSelectPromptClick}
              className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-[#D92B2B] rounded-lg hover:bg-[#B82020] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
            >
              Select Recipient
            </button>
          ) : isRevealed ? (
            <a
              href={person.primaryStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-[#D92B2B] rounded-lg hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
            >
              Buy on {person.primaryStoreLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={onRevealClick}
              className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 text-sm font-semibold text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
            >
              Open Envelope
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
