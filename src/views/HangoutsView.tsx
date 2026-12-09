import { useMemo, useState } from 'react';
import { PenLine, Search, X } from 'lucide-react';
import type { EventTone, Hangout, HangoutVibe } from '../types/frolic';
import { filterHangouts, getAttendeeCount } from '../utils/frolicLogic';
import { HangoutCard } from '../components/HangoutCard';

interface HangoutsViewProps {
  hangouts: Hangout[];
  rsvpIds: string[];
  onToggleRsvp: (hangoutId: string) => void;
  onAddPotluck: (hangoutId: string, item: string) => { valid: boolean; error?: string };
  onRemovePotluck: (hangoutId: string, potluckId: string) => void;
  onOpenHostStudio: () => void;
}

const VIBE_FILTERS: (HangoutVibe | 'All')[] = [
  'All',
  'Outdoors & Picnics',
  'Board Games & Crafts',
  'Books & Poetry',
  'Chai & Walks',
  'Peer Support & Civic',
  'Low-Sensory / Quiet',
];

export function HangoutsView({
  hangouts,
  rsvpIds,
  onToggleRsvp,
  onAddPotluck,
  onRemovePotluck,
  onOpenHostStudio,
}: HangoutsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTone, setActiveTone] = useState<EventTone | 'All'>('All');
  const [activeVibe, setActiveVibe] = useState<HangoutVibe | 'All'>('All');

  const visibleHangouts = useMemo(
    () => filterHangouts(hangouts, searchQuery, activeVibe, activeTone),
    [hangouts, searchQuery, activeVibe, activeTone],
  );

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full rainbow-pill-bg text-[#1E2620] border border-[#1E2620]/10 -rotate-1">
            UPCOMING EVENTS · {hangouts.length} GATHERINGS
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
            Upcoming Events
          </h1>
          <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
            Switch between playful afternoons (<strong className="text-[#1E2620]">Frolic &amp; Play</strong>) and grounded peer circles (<strong className="text-[#4B3073]">Hold Space</strong>)—every event includes Metro directions, rain backups, and honest comfort notes.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenHostStudio}
          className="spring-btn self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap shrink-0"
        >
          <PenLine className="w-4 h-4" aria-hidden="true" />
          <span>Post an Event</span>
        </button>
      </section>

      {/* Filter Bar: Dual-Vibe Toggle + Search + Scrollable Vibe Pills */}
      <section aria-label="Filter events" className="zine-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Tone Toggle */}
          <div
            role="group"
            aria-label="Filter events by tone"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FCF9F3] border border-[#1E2620]/12 self-start shrink-0"
          >
            {(
              [
                { id: 'All', label: 'All' },
                { id: 'frolic', label: '🌈 Frolic & Play' },
                { id: 'hold-space', label: '🪷 Hold Space' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={activeTone === opt.id}
                onClick={() => setActiveTone(opt.id)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTone === opt.id
                    ? 'bg-[#1E2620] text-[#FCF9F3]'
                    : 'text-[#5A665D] hover:text-[#1E2620]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 min-w-0">
            <label htmlFor="hangout-search" className="sr-only">
              Search events by title, Metro station, host, or comfort note
            </label>
            <Search
              className="w-4 h-4 text-[#5A665D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="hangout-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Cubbon Park, Indiranagar Metro, board games, housing..."
              className="w-full rounded-full bg-[#FCF9F3] border border-[#1E2620]/12 pl-11 pr-10 py-2.5 text-sm text-[#1E2620] placeholder:text-[#5A665D]/75 focus:outline-none focus:border-[#1E2620]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#5A665D] hover:text-[#1E2620] hover:bg-[#1E2620]/6"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter events by vibe"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {VIBE_FILTERS.map((vibe) => {
            const active = activeVibe === vibe;
            return (
              <button
                key={vibe}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveVibe(vibe)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
                  active
                    ? 'bg-[#1E2620] text-[#FCF9F3]'
                    : 'bg-[#FCF9F3] text-[#1E2620] border border-[#1E2620]/10 hover:bg-[#E7F2EA]'
                }`}
              >
                {vibe}
              </button>
            );
          })}
        </div>
      </section>

      {/* Event Grid */}
      {visibleHangouts.length === 0 ? (
        <div className="zine-card rounded-[28px] p-10 text-center space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
            No events match that exact mix yet
          </h2>
          <p className="text-sm text-[#5A665D] max-w-md mx-auto">
            Try clearing your search or tone filter—or post a brand-new gathering of your own in the
            Studio.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTone('All');
                setActiveVibe('All');
              }}
              className="spring-btn px-4 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3]"
            >
              Show All Events
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleHangouts.map((hangout) => (
            <HangoutCard
              key={hangout.id}
              hangout={hangout}
              isGoing={rsvpIds.includes(hangout.id)}
              attendeeCount={getAttendeeCount(hangout, rsvpIds)}
              onToggleRsvp={onToggleRsvp}
              onAddPotluck={onAddPotluck}
              onRemovePotluck={onRemovePotluck}
            />
          ))}
        </div>
      )}
    </div>
  );
}
