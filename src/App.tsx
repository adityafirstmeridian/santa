import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  MailOpen,
  ShoppingBag,
  Sparkles,
  Square,
  Users,
  Volume2,
  Vote
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { WelcomeGreetingStage } from './components/WelcomeGreetingStage';
import { SecretEnvelopeStage } from './components/SecretEnvelopeStage';
import { StoreRedirectHub } from './components/StoreRedirectHub';
import { JaNeinParliament } from './components/JaNeinParliament';
import { ProductTeamShowcase } from './components/ProductTeamShowcase';
import { AnnouncementTicker } from './components/AnnouncementTicker';
import { FestiveDressCodeCard } from './components/FestiveDressCodeCard';
import {
  playCardFlip,
  playEnvelopeSnap,
  playSleighBells,
  startJingleBellLoop,
  stopAllSantaAudio
} from './utils/sound';
import { RECIPIENT_WISHLISTS, RecipientWishlist } from './data/wishlists';

const COMPANY_STEPS = [
  { label: '01. Select', value: 'Pick Your Match' },
  { label: '02. Preview', value: 'See Exact Wish' },
  { label: '03. Redirect', value: 'Direct Buy Links' },
  { label: '04. Built By', value: 'FM Product Team' }
];

export default function App() {
  const [selectedPersonId, setSelectedPersonId] = useState<RecipientWishlist['id'] | ''>('');
  const [isRevealed, setIsRevealed] = useState(false);
  const [isJinglePlaying, setIsJinglePlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lastVisitedStore, setLastVisitedStore] = useState<string | null>(null);
  const [footerLogoError, setFooterLogoError] = useState(false);
  const selectRef = useRef<HTMLSelectElement | null>(null);
  const userStoppedRef = useRef(false);

  const activePerson = selectedPersonId
    ? RECIPIENT_WISHLISTS.find((p) => p.id === selectedPersonId) ?? null
    : null;

  useEffect(() => {
    let mounted = true;

    const unlockAndPlay = async () => {
      if (!mounted || userStoppedRef.current) return;
      const started = await startJingleBellLoop();
      if (mounted && started) {
        setIsJinglePlaying(true);
        setMuted(false);
        window.removeEventListener('pointerdown', unlockAndPlay);
        window.removeEventListener('keydown', unlockAndPlay);
        window.removeEventListener('touchstart', unlockAndPlay);
      }
    };

    startJingleBellLoop().then((started) => {
      if (!mounted) return;
      if (started && !userStoppedRef.current) {
        setIsJinglePlaying(true);
      } else if (!userStoppedRef.current) {
        window.addEventListener('pointerdown', unlockAndPlay, { passive: true });
        window.addEventListener('keydown', unlockAndPlay, { passive: true });
        window.addEventListener('touchstart', unlockAndPlay, { passive: true });
      }
    });

    return () => {
      mounted = false;
      window.removeEventListener('pointerdown', unlockAndPlay);
      window.removeEventListener('keydown', unlockAndPlay);
      window.removeEventListener('touchstart', unlockAndPlay);
      stopAllSantaAudio();
    };
  }, []);

  const handleToggleJingle = async () => {
    if (isJinglePlaying) {
      userStoppedRef.current = true;
      stopAllSantaAudio();
      setIsJinglePlaying(false);
      setMuted(true);
    } else {
      userStoppedRef.current = false;
      setMuted(false);
      const started = await startJingleBellLoop();
      setIsJinglePlaying(started);
    }
  };

  const handleUnmuteAndPlaySanta = () => {
    userStoppedRef.current = false;
    setMuted(false);
  };

  const handlePersonChange = (newId: RecipientWishlist['id'] | '') => {
    setSelectedPersonId(newId);
    setLastVisitedStore(null);
    if (newId) {
      setIsRevealed(true);
      playEnvelopeSnap(muted);
      if (!isJinglePlaying && !userStoppedRef.current) {
        startJingleBellLoop().then((started) => {
          if (started) setIsJinglePlaying(true);
        });
      }
    } else {
      setIsRevealed(false);
      playCardFlip(muted);
    }
  };

  const handleReveal = () => {
    setIsRevealed(true);
    playEnvelopeSnap(muted);
    if (!isJinglePlaying) {
      playSleighBells(muted);
    }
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

  const handleFocusDropdown = () => {
    const el = document.getElementById('briefing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      selectRef.current?.focus();
    }, 200);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#18181B] overflow-x-hidden pb-20 md:pb-0">
      <AnnouncementTicker />
      <Navbar
        person={activePerson}
        isRevealed={isRevealed}
        onRevealClick={handleNavbarReveal}
        onSelectPromptClick={handleFocusDropdown}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
        {/* Hero Split */}
        <section id="briefing" className="py-6 sm:py-12 lg:py-14 scroll-mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-start">
              {/* Recipient Dropdown Selector */}
              <div className="w-full mb-5 rounded-2xl bg-[#F6EBDA] border-2 border-[#D92B2B] p-4 sm:p-5 shadow-md ring-4 ring-[#D92B2B]/10">
                <label
                  htmlFor="recipient-select"
                  className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#B82020] mb-2.5"
                >
                  <Users className="w-4 h-4 text-[#D92B2B]" />
                  <span>Select Your Secret Santa Recipient</span>
                </label>
                <div className="relative">
                  <select
                    ref={selectRef}
                    id="recipient-select"
                    value={selectedPersonId}
                    onChange={(e) => handlePersonChange(e.target.value as RecipientWishlist['id'] | '')}
                    className="w-full appearance-none min-h-[52px] pl-4 pr-12 py-2.5 rounded-xl bg-white border-2 border-zinc-900/25 font-display text-lg sm:text-xl font-extrabold tracking-tight text-zinc-950 shadow-xs cursor-pointer hover:border-[#D92B2B] focus:outline-none focus:ring-2 focus:ring-[#D92B2B]"
                  >
                    <option value="">-- Choose a Name --</option>
                    {RECIPIENT_WISHLISTS.map((person) => (
                      <option key={person.id} value={person.id} className="font-bold">
                        {person.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none w-5 h-5 stroke-[2.5] text-[#D92B2B] absolute right-4 top-1/2 -translate-y-1/2"
                  />
                </div>
              </div>

              {!activePerson ? (
                <>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-600 mb-3">
                    <span className="font-semibold text-[#3E1078]">FirstMeridian Business Services</span>
                    <span aria-hidden="true">·</span>
                    <span>Secret Santa 2026</span>
                  </div>

                  <h1 className="font-display text-[clamp(2rem,4.6vw,3.35rem)] leading-[1.08] font-bold tracking-tight text-zinc-900 text-balance">
                    Season&apos;s Greetings, Team FirstMeridian!
                  </h1>

                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-zinc-600 leading-relaxed max-w-prose">
                    Built with festive energy by the <strong className="text-[#3E1078] font-semibold">FirstMeridian Product Team</strong>. Select the colleague whose name you drew above to reveal their exact wishlist and jump straight to buy links.
                  </p>

                  <div className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={handleFocusDropdown}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-3 rounded-xl bg-[#D92B2B] text-white text-sm sm:text-base font-semibold hover:bg-[#B82020] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                    >
                      <Users className="w-4 h-4" />
                      <span>Select Your Santa Recipient</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleToggleJingle}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-4 py-3 rounded-xl bg-white border border-zinc-900/15 text-zinc-900 text-sm sm:text-base font-medium hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900"
                    >
                      {isJinglePlaying ? (
                        <>
                          <Square className="w-4 h-4 fill-current text-[#D92B2B]" />
                          <span>Stop Santa Jingle</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4 text-[#D92B2B]" />
                          <span>Play Santa Jingle</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-600 mb-3">
                    <span className="font-semibold text-[#3E1078]">FirstMeridian Business Services</span>
                    <span aria-hidden="true">·</span>
                    <span>Recipient: {activePerson.name}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePerson.wishlistTag}</span>
                  </div>

                  <h1 className="font-display text-[clamp(2rem,4.6vw,3.35rem)] leading-[1.08] font-bold tracking-tight text-zinc-900 text-balance">
                    {activePerson.headline}
                  </h1>

                  <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-zinc-600 leading-relaxed max-w-prose">
                    {activePerson.briefingNote}
                  </p>

                  <div className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                    {!isRevealed ? (
                      <button
                        type="button"
                        onClick={handleReveal}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-3 rounded-xl bg-[#D92B2B] text-white text-sm sm:text-base font-semibold hover:bg-[#B82020] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                      >
                        <MailOpen className="w-4 h-4" />
                        <span>Reveal {activePerson.shortName}&apos;s Gift</span>
                      </button>
                    ) : (
                      <a
                        href={activePerson.primaryStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setLastVisitedStore(activePerson.primaryStoreLabel)}
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-5 py-3 rounded-xl bg-[#D92B2B] text-white text-sm sm:text-base font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B]"
                      >
                        <span>Buy on {activePerson.primaryStoreLabel}</span>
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
                </>
              )}
            </div>

            <div className="lg:col-span-7">
              {!activePerson ? (
                <WelcomeGreetingStage
                  isJinglePlaying={isJinglePlaying}
                  onToggleJingle={handleToggleJingle}
                  onUnmuteAndPlaySanta={handleUnmuteAndPlaySanta}
                  onSelectPerson={(id) => handlePersonChange(id)}
                  onFocusDropdown={handleFocusDropdown}
                />
              ) : (
                <SecretEnvelopeStage
                  person={activePerson}
                  isRevealed={isRevealed}
                  onReveal={handleReveal}
                  onReset={handleReset}
                  muted={muted}
                  isJinglePlaying={isJinglePlaying}
                  onToggleJingle={handleToggleJingle}
                  onUnmuteAndPlaySanta={handleUnmuteAndPlaySanta}
                />
              )}
            </div>
          </div>

          {/* Full-width 4-Column Strip below Hero Split */}
          <div
            id="how-it-works"
            className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-900/12 rounded-2xl bg-white divide-x divide-y lg:divide-y-0 divide-zinc-900/10 overflow-hidden"
          >
            {(activePerson ? activePerson.specs : COMPANY_STEPS).map((spec) => (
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

        {activePerson && (
          <>
            {/* Storefront Redirects & Random Policy Deck */}
            <StoreRedirectHub
              person={activePerson}
              muted={muted}
              onStoreVisit={(storeName) => setLastVisitedStore(storeName)}
            />

            {/* Interactive Ja! / Nein Vote & Gift Tag Builder */}
            <JaNeinParliament
              person={activePerson}
              muted={muted}
              lastVisitedStore={lastVisitedStore}
            />
          </>
        )}

        {/* Festive Dress Code Section */}
        <FestiveDressCodeCard />

        {/* Eye-catching FirstMeridian Product Team Holiday Showcase */}
        <ProductTeamShowcase muted={muted} />
      </main>

      <footer className="border-t border-zinc-900/10 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-zinc-600">
          <div className="flex flex-wrap items-center gap-3">
            {!footerLogoError && (
              <img
                src="/assets/aistudio/FirstMeridian_Corporate_Logo_d819fc6d.png"
                alt="FirstMeridian"
                referrerPolicy="no-referrer"
                onError={() => setFooterLogoError(true)}
                className="h-7 w-auto object-contain"
              />
            )}
            <p>
              Crafted by <span className="font-semibold text-[#3E1078]">FirstMeridian Product Team</span> · Secret Santa 2026
              {activePerson ? ` · Viewing ${activePerson.name}` : ''}
            </p>
          </div>
          {activePerson && (
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              {activePerson.stores.map((store) => (
                <a
                  key={store.id}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-900 hover:underline underline-offset-4 transition-colors py-1"
                >
                  {store.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </footer>

      {/* Mobile Thumb-Zone Bottom Bar (<=15% viewport height, md:hidden) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-zinc-900/12 px-2 py-1.5"
      >
        {!activePerson ? (
          <div className="grid grid-cols-3 gap-1.5 items-center">
            <button
              type="button"
              onClick={handleFocusDropdown}
              className="col-span-2 flex items-center justify-center gap-2 min-h-[46px] rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Select Your Santa</span>
            </button>

            <button
              type="button"
              onClick={handleToggleJingle}
              className={`flex flex-col items-center justify-center min-h-[46px] rounded-lg transition-colors cursor-pointer ${
                isJinglePlaying
                  ? 'bg-zinc-900 text-white'
                  : 'bg-white text-zinc-800 border border-zinc-900/12'
              }`}
            >
              {isJinglePlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span className="text-[11px] font-medium mt-0.5">Stop Jingle</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#D92B2B]" />
                  <span className="text-[11px] font-medium mt-0.5">Play Jingle</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-1 items-center">
            <a
              href="#reveal"
              onClick={() => {
                if (!isRevealed) handleReveal();
              }}
              className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-[11px] font-medium mt-0.5">Wish</span>
            </a>

            <a
              href="#stores"
              className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-[11px] font-medium mt-0.5">Buy</span>
            </a>

            <a
              href="#parliament"
              className="flex flex-col items-center justify-center min-h-[46px] rounded-lg text-zinc-700 hover:text-zinc-900 hover:bg-zinc-900/5 transition-colors"
            >
              <Vote className="w-4 h-4" />
              <span className="text-[11px] font-medium mt-0.5">Vote</span>
            </a>

            <a
              href={activePerson.primaryStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setLastVisitedStore(activePerson.primaryStoreLabel)}
              className="flex flex-col items-center justify-center min-h-[46px] rounded-lg bg-[#D92B2B] text-white font-semibold hover:bg-[#B82020] transition-colors px-1"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-[10px] font-semibold mt-0.5 truncate max-w-full">
                {activePerson.primaryStoreLabel}
              </span>
            </a>
          </div>
        )}
      </nav>
    </div>
  );
}
