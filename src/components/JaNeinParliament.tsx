import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { playJaFanfare, playNeinThud } from '../utils/sound';
import { ZEPTO_PRODUCT_URL } from '../constants/stores';

interface JaNeinParliamentProps {
  muted: boolean;
  lastVisitedStore: string | null;
}

const CONFETTI_PIECES = [
  { left: '10%', color: '#D92B2B', delay: '0ms' },
  { left: '22%', color: '#C98A2C', delay: '60ms' },
  { left: '35%', color: '#18181B', delay: '120ms' },
  { left: '48%', color: '#D92B2B', delay: '40ms' },
  { left: '62%', color: '#C98A2C', delay: '90ms' },
  { left: '75%', color: '#18181B', delay: '30ms' },
  { left: '88%', color: '#D92B2B', delay: '110ms' }
];

export const JaNeinParliament: React.FC<JaNeinParliamentProps> = ({ muted, lastVisitedStore }) => {
  const [vote, setVote] = useState<'ja' | 'nein' | null>(null);
  const [neinShaking, setNeinShaking] = useState(false);
  const [santaAlias, setSantaAlias] = useState('');
  const [copiedNote, setCopiedNote] = useState(false);

  const handleVoteJa = () => {
    setVote('ja');
    playJaFanfare(muted);
  };

  const handleVoteNein = () => {
    setVote('nein');
    setNeinShaking(true);
    playNeinThud(muted);
    window.setTimeout(() => setNeinShaking(false), 350);
  };

  const aliasText = santaAlias.trim() || 'Your Secret Santa';
  const generatedGiftNote = `Hey Aditya! Motion passed with a unanimous JA! Hope you're ready for Secret Hitler game night. — ${aliasText}`;

  const handleCopyGiftNote = async () => {
    try {
      await navigator.clipboard.writeText(generatedGiftNote);
      setCopiedNote(true);
      window.setTimeout(() => setCopiedNote(false), 2200);
    } catch {
      setCopiedNote(false);
    }
  };

  return (
    <section id="parliament" className="py-10 sm:py-16 border-t border-zinc-900/10 scroll-mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-start">
        {/* Left: Parliament Vote Prompt & Ballot Cards */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mb-2">
            <span>03. Secret Ballot</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Vote</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 text-balance">
            Cast your ballot: is Aditya getting this gift?
          </h2>
          <p className="text-zinc-600 mt-2.5 text-sm sm:text-base leading-relaxed max-w-xl">
            Just like in the game, every Secret Santa vote starts with a secret ballot card. Tap <strong className="text-zinc-900">ja!</strong> to unlock a ready-to-paste gift note for your delivery box, or test what happens when you bluff <strong className="text-zinc-900">nein</strong>.
          </p>

          {/* Interactive Ja! / Nein Cards */}
          <div className="mt-6 sm:mt-7 grid grid-cols-2 gap-3 sm:gap-4 max-w-md">
            <button
              type="button"
              onClick={handleVoteJa}
              className={`group relative rounded-2xl p-3.5 sm:p-6 text-center border-2 transition-all duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D92B2B] ${
                vote === 'ja'
                  ? 'bg-white border-[#D92B2B] shadow-md -translate-y-0.5'
                  : 'bg-white border-zinc-900/15 hover:border-zinc-900 hover:-translate-y-0.5 shadow-xs'
              }`}
            >
              <div className="border border-zinc-900/15 rounded-xl py-5 sm:py-6 px-2 sm:px-3 bg-[#FAF7F2]">
                <span className="font-display text-3xl sm:text-5xl font-bold text-zinc-900 tracking-tight block">
                  ja!
                </span>
                <span className="font-mono text-xs text-zinc-600 mt-1.5 sm:mt-2 block">
                  Approve Gift
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={handleVoteNein}
              className={`group relative rounded-2xl p-3.5 sm:p-6 text-center border-2 transition-all duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zinc-900 ${
                neinShaking ? 'animate-shake' : ''
              } ${
                vote === 'nein'
                  ? 'bg-zinc-900 border-zinc-900 text-white shadow-md'
                  : 'bg-zinc-900 border-zinc-900 text-white hover:bg-zinc-800 hover:-translate-y-0.5 shadow-xs'
              }`}
            >
              <div className="border border-white/20 rounded-xl py-5 sm:py-6 px-2 sm:px-3 bg-zinc-950/60">
                <span className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight block">
                  nein
                </span>
                <span className="font-mono text-xs text-zinc-300 mt-1.5 sm:mt-2 block">
                  Veto / Bluff
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Right: Dynamic Outcome Panel */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-white border border-zinc-900/12 p-5 sm:p-7 shadow-sm min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
            {vote === 'ja' && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden">
                {CONFETTI_PIECES.map((piece, i) => (
                  <span
                    key={i}
                    style={{
                      left: piece.left,
                      backgroundColor: piece.color,
                      animationDelay: piece.delay
                    }}
                    className="animate-confetti absolute top-0 w-2.5 h-3.5 rounded-xs"
                  />
                ))}
              </div>
            )}

            {vote === null && (
              <div className="my-auto">
                <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                  Parliament Waiting
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 mt-2">
                  Tap <span className="italic">ja!</span> or <span className="italic">nein</span> to register your Secret Santa vote.
                </h3>
                <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
                  {lastVisitedStore
                    ? `Looks like you already peeked at ${lastVisitedStore}. Lock in your vote and grab a custom gift note for Aditya!`
                    : 'Your vote stays private in this browser — plus you get a custom Secret Santa gift-box note if you pass the motion.'}
                </p>
              </div>
            )}

            {vote === 'nein' && (
              <div className="my-auto">
                <p className="font-mono text-xs text-[#D92B2B] font-semibold uppercase tracking-wider">
                  Veto Detected
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 mt-2">
                  Nice try, Secret Fascist — Aditya knows you&apos;re bluffing.
                </h3>
                <p className="text-sm text-zinc-600 mt-2.5 leading-relaxed">
                  A veto won&apos;t stop game night. Flip that ballot to <strong className="text-zinc-900">ja!</strong> or jump straight to Zepto for 10-minute delivery.
                </p>
                <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleVoteJa}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Switch Vote to Ja!
                  </button>
                  <a
                    href={ZEPTO_PRODUCT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Check Zepto Anyway</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {vote === 'ja' && (
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-emerald-700 font-semibold uppercase tracking-wider">
                    Motion Passed · Gift Approved
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900 mt-1.5">
                  You&apos;re officially Aditya&apos;s favorite Secret Santa.
                </h3>

                <div className="mt-4">
                  <label
                    htmlFor="santa-alias"
                    className="block text-xs font-medium text-zinc-600 mb-1.5"
                  >
                    Sign your Secret Santa alias (optional)
                  </label>
                  <input
                    id="santa-alias"
                    type="text"
                    value={santaAlias}
                    onChange={(e) => setSantaAlias(e.target.value)}
                    placeholder="e.g. Chancellor Claus"
                    maxLength={40}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-zinc-900/15 bg-[#FAF7F2] text-base sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#D92B2B]"
                  />
                </div>

                <div className="mt-3 p-3.5 rounded-xl bg-[#FAF7F2] border border-zinc-900/10 text-sm text-zinc-700 leading-relaxed">
                  {generatedGiftNote}
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyGiftNote}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedNote ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedNote ? 'Copied Gift Note' : 'Copy Gift Note'}</span>
                  </button>

                  <a
                    href={ZEPTO_PRODUCT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-[#D92B2B] text-white text-sm font-semibold hover:bg-[#B82020] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Buy on Zepto</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
