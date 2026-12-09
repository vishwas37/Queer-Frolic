import { useState, type FormEvent } from 'react';
import { Check, MapPin, Plus, Users, X } from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type { Hangout } from '../types/frolic';

interface HangoutCardProps {
  hangout: Hangout;
  isGoing: boolean;
  attendeeCount: number;
  onToggleRsvp: (hangoutId: string) => void;
  onAddPotluck?: (hangoutId: string, item: string) => { valid: boolean; error?: string };
  onRemovePotluck?: (hangoutId: string, potluckId: string) => void;
  compact?: boolean;
}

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
    <article className="zine-card zine-card-interactive rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="space-y-3.5">
        {/* Top Row: Tilted Date Sticker + Format metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full -rotate-2"
            style={{
              backgroundColor: tint.bg,
              color: tint.ink,
              border: `1px solid ${tint.border}`,
            }}
          >
            {hangout.dateSticker}
          </span>
          <span className="text-xs font-medium text-[#5A665D]">
            {hangout.format} · Hosted by {hangout.host}
          </span>
        </div>

        {/* Event Title & Details */}
        <div>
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

        <p className="text-[15px] leading-relaxed text-[#1E2620]/85">{hangout.description}</p>

        {/* Accessibility & Comfort Notes (clean unboxed prose) */}
        <div className="pt-2 border-t border-[#1E2620]/8 space-y-1.5">
          <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
            Comfort & Accessibility
          </p>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#5A665D]">
            {hangout.accessibilityNotes.join(' · ')}
          </p>
          <p className="text-xs font-medium text-[#254D32]">
            {hangout.vibes.join(' · ')}
          </p>
        </div>

        {/* Potluck & Contribution Board */}
        {!compact && (hangout.potluckItems.length > 0 || isGoing) && (
          <div className="rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/8 p-3.5 space-y-2.5">
            <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
              On the Picnic Blanket ({hangout.potluckItems.length})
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
                      aria-label={`Remove '${entry.item}' from potluck list`}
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
                    placeholder="e.g. Homemade brownies, UNO deck..."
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

      {/* Footer: Attendee counter + RSVP button */}
      <div className="pt-3 border-t border-[#1E2620]/8 flex items-center justify-between gap-3">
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
          aria-label={isGoing ? `Cancel RSVP for ${hangout.title}` : `Count Me In for ${hangout.title}`}
          className={`spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
            isGoing
              ? 'bg-[#E7F2EA] text-[#254D32] border border-[#254D32]/25'
              : 'bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]'
          }`}
        >
          {isGoing ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Going</span>
            </>
          ) : (
            <span>Count Me In</span>
          )}
        </button>
      </div>
    </article>
  );
}
