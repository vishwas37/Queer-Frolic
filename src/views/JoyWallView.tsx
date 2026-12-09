import { useMemo, useState, type FormEvent } from 'react';
import { Flower2, Pin } from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type { JoyMood, JoyNote, PastelTint } from '../types/frolic';
import { filterJoyNotes, validateJoyNote } from '../utils/frolicLogic';

interface JoyWallViewProps {
  notes: JoyNote[];
  likedNoteIds: string[];
  onAddNote: (payload: {
    text: string;
    mood: JoyMood;
    tint: PastelTint;
    author: string;
  }) => void;
  onToggleLike: (noteId: string) => void;
}

const MOODS: (JoyMood | 'All')[] = [
  'All',
  'Small Wins',
  'Euphoria Moments',
  'Missed Connections',
  'Gratitude',
];

const COMPOSER_MOODS: JoyMood[] = [
  'Small Wins',
  'Euphoria Moments',
  'Missed Connections',
  'Gratitude',
];

const TINTS: PastelTint[] = ['marigold', 'sage', 'coral', 'sky', 'lavender'];

export function JoyWallView({
  notes,
  likedNoteIds,
  onAddNote,
  onToggleLike,
}: JoyWallViewProps) {
  const [activeMood, setActiveMood] = useState<JoyMood | 'All'>('All');
  const [noteText, setNoteText] = useState('');
  const [noteMood, setNoteMood] = useState<JoyMood>('Euphoria Moments');
  const [noteTint, setNoteTint] = useState<PastelTint>('marigold');
  const [noteAuthor, setNoteAuthor] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [justPinned, setJustPinned] = useState(false);

  const visibleNotes = useMemo(() => filterJoyNotes(notes, activeMood), [notes, activeMood]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const check = validateJoyNote(noteText);
    if (!check.valid) {
      setFormError(check.error ?? 'Please write a short note.');
      return;
    }

    onAddNote({
      text: noteText.trim(),
      mood: noteMood,
      tint: noteTint,
      author: noteAuthor.trim() || 'Anonymous Sunbeam',
    });

    setNoteText('');
    setNoteAuthor('');
    setFormError(null);
    setJustPinned(true);
    setActiveMood('All');
    window.setTimeout(() => setJustPinned(false), 2600);
  };

  return (
    <div className="space-y-8">
      <section className="space-y-2 max-w-2xl">
        <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F1EAFC] text-[#4B3073] rotate-1">
          COMMUNITY BULLETIN · {notes.length} PINNED NOTES
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
          The Joy Wall
        </h1>
        <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
          A corkboard in the sun for tiny triumphs, gender-euphoric mornings, shy park waves, and
          notes of gratitude.
        </p>
      </section>

      {/* Pin a Note Composer */}
      <section aria-labelledby="pin-note-heading" className="zine-card rounded-[28px] p-5 sm:p-7">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="pin-note-heading" className="font-display text-xl sm:text-2xl font-semibold text-[#1E2620]">
              Pin a note to the meadow wall
            </h2>
            <span
              className={`font-mono-stamp text-xs ${
                noteText.length > 260 ? 'text-[#7D2E3B] font-semibold' : 'text-[#5A665D]'
              }`}
            >
              {noteText.length} / 280
            </span>
          </div>

          <div>
            <label htmlFor="joy-note-text" className="sr-only">
              Write your community note (up to 280 characters)
            </label>
            <textarea
              id="joy-note-text"
              rows={3}
              maxLength={280}
              value={noteText}
              onChange={(e) => {
                setNoteText(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Share a small win, a gender-euphoria moment, a kind missed connection, or something you’re grateful for..."
              className="w-full rounded-[20px] bg-[#FCF9F3] border-[1.5px] border-[#1E2620]/12 px-4 py-3 text-[15px] text-[#1E2620] placeholder:text-[#5A665D]/70 focus:outline-none focus:border-[#1E2620] resize-y"
            />
            {formError && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#7D2E3B]">
                {formError}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Mood selector */}
            <div className="md:col-span-6 space-y-1.5">
              <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                Mood tag
              </p>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose mood for your note">
                {COMPOSER_MOODS.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    aria-pressed={noteMood === mood}
                    onClick={() => setNoteMood(mood)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      noteMood === mood
                        ? 'bg-[#1E2620] text-[#FCF9F3]'
                        : 'bg-[#FCF9F3] text-[#1E2620] border border-[#1E2620]/12 hover:bg-[#E7F2EA]'
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            {/* Pastel paper tint selector */}
            <div className="md:col-span-3 space-y-1.5">
              <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                Paper tint
              </p>
              <div className="flex items-center gap-2" role="group" aria-label="Choose note paper tint">
                {TINTS.map((tintKey) => {
                  const style = PASTEL_TINT_STYLES[tintKey];
                  const active = noteTint === tintKey;
                  return (
                    <button
                      key={tintKey}
                      type="button"
                      aria-pressed={active}
                      aria-label={`Paper tint: ${style.label}`}
                      onClick={() => setNoteTint(tintKey)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        active ? 'scale-110 border-[#1E2620]' : 'border-[#1E2620]/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: style.bg }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Optional signature */}
            <div className="md:col-span-3 space-y-1.5">
              <label
                htmlFor="joy-note-author"
                className="block font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]"
              >
                Sign as (optional)
              </label>
              <input
                id="joy-note-author"
                type="text"
                maxLength={32}
                value={noteAuthor}
                onChange={(e) => setNoteAuthor(e.target.value)}
                placeholder="Anonymous Sunbeam"
                className="w-full rounded-full bg-[#FCF9F3] border border-[#1E2620]/12 px-3.5 py-2 text-xs sm:text-sm text-[#1E2620] placeholder:text-[#5A665D]/70 focus:outline-none focus:border-[#1E2620]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[#5A665D]">
              Saved locally in your browser & included in JSON backups.
            </p>
            <div className="flex items-center gap-3">
              {justPinned && (
                <span role="status" className="text-xs font-semibold text-[#254D32]">
                  Pinned to the wall!
                </span>
              )}
              <button
                type="submit"
                className="spring-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap"
              >
                <Pin className="w-4 h-4" aria-hidden="true" />
                <span>Pin Note</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* Mood Filter Pills */}
      <div
        role="group"
        aria-label="Filter joy wall notes by mood"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {MOODS.map((mood) => {
          const active = activeMood === mood;
          return (
            <button
              key={mood}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveMood(mood)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#1E2620] text-[#FCF9F3]'
                  : 'bg-[#FFFFFF] text-[#1E2620] border-[1.5px] border-[#1E2620]/10 hover:bg-[#FDF3D7]'
              }`}
            >
              {mood}
            </button>
          );
        })}
      </div>

      {/* Masonry Meadow Wall */}
      {visibleNotes.length === 0 ? (
        <div className="zine-card rounded-[28px] p-10 text-center space-y-2">
          <p className="font-display text-2xl font-semibold text-[#1E2620]">
            No notes under “{activeMood}” yet
          </p>
          <p className="text-sm text-[#5A665D]">Pin the very first one above!</p>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleNotes.map((note) => {
            const style = PASTEL_TINT_STYLES[note.tint] ?? PASTEL_TINT_STYLES.marigold;
            const liked = likedNoteIds.includes(note.id);
            const totalLikes = note.baseLikes + (liked ? 1 : 0);

            return (
              <article
                key={note.id}
                className="break-inside-avoid rounded-[26px] p-5 sm:p-6 border-[1.5px] shadow-[0_10px_24px_-14px_rgba(30,38,32,0.14)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1"
                style={{
                  backgroundColor: style.bg,
                  borderColor: style.border,
                  transform: `rotate(${note.rotation}deg)`,
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="font-mono-stamp text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: style.ink }}
                  >
                    {note.mood}
                  </span>
                  <span
                    className="w-3 h-3 rounded-full border border-[#1E2620]/20 bg-[#FFFDF9]"
                    aria-hidden="true"
                  />
                </div>

                <p className="text-[15px] sm:text-base leading-relaxed text-[#1E2620] font-medium">
                  “{note.text}”
                </p>

                <div className="mt-5 pt-3 border-t border-[#1E2620]/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#1E2620]/75 truncate">
                    — {note.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleLike(note.id)}
                    aria-pressed={liked}
                    aria-label={
                      liked
                        ? `Remove flower reaction from note by ${note.author}`
                        : `Send flower reaction to note by ${note.author}`
                    }
                    className={`spring-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      liked
                        ? 'bg-[#FFFFFF] text-[#7D2E3B] border-[#7D2E3B]/25'
                        : 'bg-[#FFFFFF]/70 text-[#1E2620] border-[#1E2620]/10 hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <Flower2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-mono-stamp">{totalLikes}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
