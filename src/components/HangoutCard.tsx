import { useState, type FormEvent } from 'react';
import { MapPin, Plus, Umbrella, Users, X } from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type { Hangout, MetroLine } from '../types/frolic';

interface HangoutCardProps {
  hangout: Hangout;
  isGoing: boolean;
  attendeeCount: number;
  onToggleRsvp: (hangoutId: string) => void;
  onAddPotluck?: (hangoutId: string, item: string) => { valid: boolean; error?: string };
  onRemovePotluck?: (hangoutId: string, potluckId: string) => void;
  compact?: boolean;
}

const METRO_LINE_STYLES: Record<MetroLine, { dot: string; bg: string; ink: string; label: string }> = {
  purple: {
    dot: '#7E3F98',
    bg: '#F4ECFA',
    ink: '#4B2863',
    label: 'Purple Line',
  },
  green: {
    dot: '#2A7B4F',
    bg: '#E8F4EC',
    ink: '#1F5135',
    label: 'Green Line',
  },
  bus: {
    dot: '#B86B22',
    bg: '#FDF3E6',
    ink: '#6E4213',
    label: 'Transit',
  },
};

export function HangoutCard({
  hangout,
  isGoing,
  attendeeCount,
  onToggleRsvp,
  onAddPotluck,
  onRemovePotluck,
  compact = false,
}: HangoutCardProps) {
  const [potluckInput, setPotluckInput] = useState('');
  const [potluckError, setPotluckError] = useState<string | null>(null);

  const tint = PASTEL_TINT_STYLES[hangout.tint] ?? PASTEL_TINT_STYLES.sage;
  const isHoldSpace = hangout.tone === 'hold-space';
  const metroStyle = hangout.nearestMetro ? METRO_LINE_STYLES[hangout.nearestMetro.line] : null;

  const handlePotluckSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!onAddPotluck) return;
    const res = onAddPotluck(hangout.id, potluckInput);
    if (!res.valid) {
      setPotluckError(res.error ?? 'Please enter an item to bring.');
      return;
    }
    setPotluckInput('');
    setPotluckError(null);
  };

  return (
    <article
      className={`zine-card rounded-[26px] overflow-hidden flex flex-col justify-between ${
        isHoldSpace ? 'grounded-card-hover' : 'rainbow-card-hover'
      }`}
    >
      {/* Delicate 4px tone-aware top stripe */}
      <div
        className={`h-[4px] w-full ${isHoldSpace ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'}`}
        aria-hidden="true"
      />

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3.5">
          {/* Top Row: Dual-Vibe Tone Pill + Tilted Date Sticker */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                isHoldSpace
                  ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/18'
                  : 'rainbow-pill-bg text-[#1E2620] border-[#1E2620]/10'
              }`}
            >
              <span aria-hidden="true">{isHoldSpace ? '🪷' : '🌈'}</span>
              <span>{isHoldSpace ? 'Hold Space' : 'Frolic & Play'}</span>
            </span>

            <span
              className={`inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
                isHoldSpace ? '' : '-rotate-2'
              }`}
              style={{
                backgroundColor: tint.bg,
                color: tint.ink,
                border: `1px solid ${tint.border}`,
              }}
            >
              {hangout.dateSticker}
            </span>
          </div>

          {/* Event Title & Location */}
          <div>
            <p className="text-xs font-medium text-[#5A665D] mb-1">
              {hangout.format} · Hosted by {hangout.host}
            </p>
            <h3 className="font-display text-xl sm:text-[22px] font-semibold leading-snug text-[#1E2620] headline-balance">
              {hangout.title}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5A665D]">
              <MapPin className="w-4 h-4 shrink-0 text-[#5A665D]" aria-hidden="true" />
              <span>
                {hangout.location} · {hangout.dateTime}
              </span>
            </p>
          </div>

          {/* Subtle, genuinely useful BLR transit + 4 PM rain backup chips */}
          {(hangout.nearestMetro || hangout.rainPlan) && (
            <div className="flex flex-wrap items-center gap-2">
              {hangout.nearestMetro && metroStyle && (
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border border-[#1E2620]/8"
                  style={{ backgroundColor: metroStyle.bg, color: metroStyle.ink }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: metroStyle.dot }}
                    aria-hidden="true"
                  />
                  <span>{hangout.nearestMetro.label}</span>
                </span>
              )}

              {hangout.rainPlan && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#EAEFFD] text-[#2D3E75] border border-[#2D3E75]/12">
                  <Umbrella className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{hangout.rainPlan}</span>
                </span>
              )}
            </div>
          )}

          <p className="text-[15px] leading-relaxed text-[#1E2620]/85">{hangout.description}</p>

          {/* Accessibility & Comfort Notes */}
          <div className="pt-2 border-t border-[#1E2620]/8 space-y-1.5">
            <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
              Comfort & Accessibility
            </p>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#5A665D]">
              {hangout.accessibilityNotes.join(' · ')}
            </p>
            <p className="text-xs font-medium text-[#254D32]">{hangout.vibes.join(' · ')}</p>
          </div>

          {/* Potluck / Contribution Board */}
          {!compact && (hangout.potluckItems.length > 0 || isGoing) && (
            <div className="rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/8 p-3.5 space-y-2.5">
              <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                {isHoldSpace ? 'Shared Care & Notes' : 'On the Picnic Blanket'} (
                {hangout.potluckItems.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {hangout.potluckItems.map((entry) => (
                  <span
                    key={entry.id}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#1E2620]/10 text-[#1E2620]"
                  >
                    <span>{entry.item}</span>
                    {entry.byUser && onRemovePotluck && (
                      <button
                        type="button"
                        onClick={() => onRemovePotluck(hangout.id, entry.id)}
                        aria-label={`Remove '${entry.item}' from contribution list`}
                        className="text-[#5A665D] hover:text-[#7D2E3B] rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>

              {isGoing && onAddPotluck && (
                <form onSubmit={handlePotluckSubmit} className="pt-1 space-y-1.5">
                  <label
                    htmlFor={`potluck-${hangout.id}`}
                    className="block text-xs font-medium text-[#1E2620]"
                  >
                    What are you bringing? (optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id={`potluck-${hangout.id}`}
                      type="text"
                      value={potluckInput}
                      onChange={(e) => {
                        setPotluckInput(e.target.value);
                        if (potluckError) setPotluckError(null);
                      }}
                      placeholder="e.g. Homemade brownies, UNO deck, extra umbrella..."
                      maxLength={60}
                      className="flex-1 min-w-0 rounded-full bg-[#FFFFFF] border border-[#1E2620]/15 px-3.5 py-2 text-xs sm:text-sm text-[#1E2620] placeholder:text-[#5A665D]/70 focus:outline-none focus:border-[#1E2620]"
                    />
                    <button
                      type="submit"
                      aria-label={`Add potluck item for ${hangout.title}`}
                      className="spring-btn inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#E7F2EA] text-[#254D32] hover:bg-[#d8ebdd] whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                  {potluckError && (
                    <p role="alert" className="text-xs text-[#7D2E3B]">
                      {potluckError}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>

        {/* Footer: Attendee counter + Punny RSVP toggle */}
        <div className="pt-3 border-t border-[#1E2620]/8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-sm font-medium text-[#5A665D]">
            <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono-stamp text-xs sm:text-[13px] text-[#1E2620]">
              {attendeeCount} going
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleRsvp(hangout.id)}
            aria-pressed={isGoing}
            aria-label={
              isGoing
                ? `Cancel RSVP for ${hangout.title}`
                : `Count Me In for ${hangout.title}`
            }
            className={`spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
              isGoing
                ? 'rainbow-pill-bg text-[#1E2620] border border-[#254D32]/25'
                : 'bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]'
            }`}
          >
            {isGoing ? (
              <span>You’re Out (and Going) 🌈</span>
            ) : (
              <span>Count Me In</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
