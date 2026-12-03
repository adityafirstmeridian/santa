import React, { useState } from 'react';
import { ArrowRight, Bell, Gift, Square, Volume2 } from 'lucide-react';
import { RecipientWishlist, RECIPIENT_WISHLISTS } from '../data/wishlists';
import { playSantaHoHoHo } from '../utils/sound';

interface WelcomeGreetingStageProps {
  isJinglePlaying: boolean;
  onToggleJingle: () => void;
  onUnmuteAndPlaySanta: () => void;
  onSelectPerson: (id: RecipientWishlist['id']) => void;
  onFocusDropdown: () => void;
}

type RosterFilter = 'all' | 'decided' | 'undecided';

export const WelcomeGreetingStage: React.FC<WelcomeGreetingStageProps> = ({
  isJinglePlaying,
  onToggleJingle,
  onUnmuteAndPlaySanta,
  onSelectPerson,
  onFocusDropdown
}) => {
  const [bellRinging, setBellRinging] = useState(false);
  const [filter, setFilter] = useState<RosterFilter>('all');

  const decidedList = RECIPIENT_WISHLISTS.filter((p) => !p.isUndecided);
  const undecidedList = RECIPIENT_WISHLISTS.filter((p) => p.isUndecided);

  const visiblePeople =
    filter === 'decided'
      ? decidedList
      : filter === 'undecided'
        ? undecidedList
        : RECIPIENT_WISHLISTS;

  const handleRingSanta = () => {
    onUnmuteAndPlaySanta();
    playSantaHoHoHo(false);
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 500);
  };

  return (
    <section id="reveal" className="relative scroll-mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-600">
          <span className="font-semibold text-[#3E1078]">FirstMeridian Product Team</span>
          <span aria-hidden="true">·</span>
          <span>{isJinglePlaying ? 'Jingle Bells Playing' : 'Jingle Stopped'}</span>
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
        </div>
      </div>

      <div className="bg-white border-2 border-[#3E1078]/15 rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-900/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#D92B2B] font-semibold">
              FirstMeridian Holiday Gift Exchange
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 mt-1 text-balance">
              Who is your Secret Santa match?
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-1.5">
              Pick a colleague from the dropdown or roster below to see their wish — or tease them if they haven&apos;t decided yet!
            </p>
          </div>

          <div
            aria-hidden="true"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#3E1078] to-[#004C97] flex items-center justify-center shrink-0 shadow-xs"
          >
            <Gift className="w-6 h-6 text-amber-200" />
          </div>
        </div>

        {/* Segmented Filter Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F2] border border-zinc-900/10 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              filter === 'all' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            All ({RECIPIENT_WISHLISTS.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('decided')}
            className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              filter === 'decided' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Wish Ready ({decidedList.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('undecided')}
            className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              filter === 'undecided' ? 'bg-white text-zinc-900 shadow-xs' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Undecided ({undecidedList.length})
          </button>
        </div>

        {/* Scrollable Compact Roster Grid */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
          {visiblePeople.map((person) => (
            <button
              key={person.id}
              type="button"
              onClick={() => onSelectPerson(person.id)}
              className="group flex items-center justify-between gap-2 min-h-[54px] px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-zinc-900/12 hover:border-[#3E1078] hover:bg-[#3E1078]/[0.04] active:scale-[0.98] text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E1078]"
            >
              <div className="min-w-0">
                <span className="font-display text-sm sm:text-base font-bold text-zinc-900 group-hover:text-[#3E1078] transition-colors block truncate">
                  {person.name}
                </span>
                <span className="font-mono text-[10px] text-zinc-500 block truncate">
                  {person.isUndecided ? 'Undecided' : 'Wish Ready'}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#D92B2B] group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-zinc-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-zinc-600">
            Crafted by the <strong className="text-[#3E1078]">FirstMeridian Product Team</strong> · Building Partnerships, Creating Value.
          </p>
          <button
            type="button"
            onClick={onFocusDropdown}
            className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-lg bg-[#3E1078] text-white text-xs sm:text-sm font-semibold hover:bg-[#2E0A5B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Use Dropdown Above
          </button>
        </div>
      </div>
    </section>
  );
};
