import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, BookmarkCheck, Shuffle, Sparkles, Trash2 } from 'lucide-react';
import { FROLIC_IDEAS, PASTEL_TINT_STYLES } from '../data/seedData';
import type { FrolicBudget, FrolicEnergy, FrolicIdea, FrolicVibe } from '../types/frolic';
import { filterFrolicIdeas, pickNextFrolic } from '../utils/frolicLogic';

interface FrolicSpinnerWidgetProps {
  savedFrolicIds: string[];
  onToggleSave: (frolicId: string) => void;
  expanded?: boolean;
  strip?: boolean;
  onOpenPlayground?: () => void;
}

const VIBES: (FrolicVibe | 'All')[] = [
  'All',
  'Solo Reset',
  'Two-Person Date',
  'Group Picnic',
  'Rainy Day Indoors',
  'Zero-Rupee Adventure',
];

const ENERGIES: (FrolicEnergy | 'Any')[] = ['Any', 'Potato', 'Breezy', 'Chaotic Good'];
const BUDGETS: (FrolicBudget | 'Any')[] = ['Any', 'Free', 'Under ₹500', 'Treat Yourself'];

export function FrolicSpinnerWidget({
  savedFrolicIds,
  onToggleSave,
  expanded = false,
  strip = false,
  onOpenPlayground,
}: FrolicSpinnerWidgetProps) {
  const [selectedVibe, setSelectedVibe] = useState<FrolicVibe | 'All'>('All');
  const [selectedEnergy, setSelectedEnergy] = useState<FrolicEnergy | 'Any'>('Any');
  const [selectedBudget, setSelectedBudget] = useState<FrolicBudget | 'Any'>('Any');
  const [currentIdea, setCurrentIdea] = useState<FrolicIdea>(FROLIC_IDEAS[0]);
  const [dealKey, setDealKey] = useState(0);
  const [showSavedList, setShowSavedList] = useState(false);

  const matchingPool = useMemo(
    () =>
      filterFrolicIdeas(FROLIC_IDEAS, {
        vibe: strip ? 'All' : selectedVibe,
        energy: expanded ? selectedEnergy : 'Any',
        budget: expanded ? selectedBudget : 'Any',
      }),
    [selectedVibe, selectedEnergy, selectedBudget, expanded, strip],
  );

  const activeCard = useMemo(() => {
    if (matchingPool.length === 0) return null;
    if (matchingPool.some((item) => item.id === currentIdea.id)) return currentIdea;
    return matchingPool[0];
  }, [matchingPool, currentIdea]);

  const savedIdeas = useMemo(
    () =>
      savedFrolicIds
        .map((id) => FROLIC_IDEAS.find((idea) => idea.id === id))
        .filter((idea): idea is FrolicIdea => Boolean(idea)),
    [savedFrolicIds],
  );

  const handleDeal = () => {
    const picked = pickNextFrolic(matchingPool, activeCard?.id ?? null);
    if (picked) {
      setCurrentIdea(picked);
      setDealKey((k) => k + 1);
    }
  };

  const handleResetFilters = () => {
    setSelectedVibe('All');
    setSelectedEnergy('Any');
    setSelectedBudget('Any');
    setCurrentIdea(FROLIC_IDEAS[0]);
    setDealKey((k) => k + 1);
  };

  const isSaved = activeCard ? savedFrolicIds.includes(activeCard.id) : false;
  const activeTint = activeCard ? PASTEL_TINT_STYLES[activeCard.tint] : PASTEL_TINT_STYLES.marigold;

  // Compact 1-card horizontal bar for lower Home page
  if (strip && activeCard) {
    return (
      <div className="zine-card rounded-[28px] overflow-hidden">
        <div className="h-[4px] w-full rainbow-top-stripe" aria-hidden="true" />
        <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div key={`${activeCard.id}-${dealKey}`} className="animate-card-deal flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full rainbow-pill-bg text-[#1E2620]">
                FROLIC IDEA STRIP
              </span>
              <span className="font-mono-stamp text-[11px] text-[#5A665D]">
                {activeCard.vibe} · {activeCard.budget} · {activeCard.duration}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E2620] headline-balance">
              {activeCard.title}
            </h3>
            <p className="text-sm text-[#5A665D] leading-relaxed max-w-3xl">
              {activeCard.prompt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDeal}
              className="spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Spin the Queer Wheel</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(activeCard.id)}
              aria-pressed={isSaved}
              className={`spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold border whitespace-nowrap ${
                isSaved
                  ? 'bg-[#E7F2EA] text-[#254D32] border-[#254D32]/25'
                  : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/15 hover:bg-[#FDF3D7]'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                  <span>Save</span>
                </>
              )}
            </button>

            {onOpenPlayground && (
              <button
                type="button"
                onClick={onOpenPlayground}
                className="spring-btn inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#4B3073] hover:bg-[#F1EAFC] whitespace-nowrap"
              >
                <span>Full Deck</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="zine-card rounded-[30px] overflow-hidden">
      <div className="h-[4px] w-full rainbow-top-stripe" aria-hidden="true" />
      <div className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block font-mono-stamp text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#FDF3D7] text-[#6E5010] -rotate-1 mb-2.5">
              FROLIC IDEA SPINNER · {matchingPool.length} IN DECK
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2620] headline-balance">
              {expanded ? 'The Full Frolic Deck' : 'Spin up a spontaneous queer adventure'}
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] text-[#5A665D]">
              Pick a mood and deal a low-pressure prompt for solo resets, dates, or group picnics.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSavedList((prev) => !prev)}
            aria-expanded={showSavedList}
            className="spring-btn self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#FCF9F3] border-[1.5px] border-[#1E2620]/12 text-[#1E2620] hover:border-[#1E2620]/25 whitespace-nowrap shrink-0"
          >
            <Bookmark className="w-4 h-4 text-[#6E5010]" aria-hidden="true" />
            <span>Saved List ({savedIdeas.length})</span>
          </button>
        </div>

        {/* Vibe selector pills */}
        <div className="space-y-3">
          <div
            role="group"
            aria-label="Filter frolic ideas by vibe"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {VIBES.map((vibe) => {
              const active = selectedVibe === vibe;
              return (
                <button
                  key={vibe}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedVibe(vibe);
                    const nextPool = filterFrolicIdeas(FROLIC_IDEAS, {
                      vibe,
                      energy: expanded ? selectedEnergy : 'Any',
                      budget: expanded ? selectedBudget : 'Any',
                    });
                    if (nextPool.length > 0) {
                      setCurrentIdea(nextPool[0]);
                      setDealKey((k) => k + 1);
                    }
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
                    active
                      ? 'bg-[#1E2620] text-[#FCF9F3]'
                      : 'bg-[#FCF9F3] text-[#1E2620] border border-[#1E2620]/10 hover:bg-[#FDF3D7]'
                  }`}
                >
                  {vibe === 'All' ? 'All Vibes' : vibe}
                </button>
              );
            })}
          </div>

          {expanded && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D] mr-1">
                  Energy:
                </span>
                {ENERGIES.map((energy) => (
                  <button
                    key={energy}
                    type="button"
                    aria-pressed={selectedEnergy === energy}
                    onClick={() => setSelectedEnergy(energy)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      selectedEnergy === energy
                        ? 'bg-[#254D32] text-[#FCF9F3]'
                        : 'bg-[#E7F2EA]/70 text-[#254D32] hover:bg-[#E7F2EA]'
                    }`}
                  >
                    {energy}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D] mr-1">
                  Budget:
                </span>
                {BUDGETS.map((budget) => (
                  <button
                    key={budget}
                    type="button"
                    aria-pressed={selectedBudget === budget}
                    onClick={() => setSelectedBudget(budget)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      selectedBudget === budget
                        ? 'bg-[#4B3073] text-[#FCF9F3]'
                        : 'bg-[#F1EAFC]/80 text-[#4B3073] hover:bg-[#F1EAFC]'
                    }`}
                  >
                    {budget}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dealt Frolic Card */}
        {activeCard ? (
          <div
            key={`${activeCard.id}-${dealKey}`}
            className="animate-card-deal rounded-[24px] p-5 sm:p-7 border-[1.5px] transition-colors"
            style={{
              backgroundColor: activeTint.bg,
              borderColor: activeTint.border,
            }}
          >
            <div
              className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium"
              style={{ color: activeTint.ink }}
            >
              <span className="font-mono-stamp uppercase tracking-wider">
                {activeCard.vibe} · {activeCard.energy} Energy
              </span>
              <span className="font-mono-stamp">
                {activeCard.budget} · {activeCard.duration}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl sm:text-[28px] font-semibold leading-snug text-[#1E2620] headline-balance">
              {activeCard.title}
            </h3>
            <p className="mt-2.5 text-base sm:text-[17px] leading-relaxed text-[#1E2620]/90 max-w-3xl">
              {activeCard.prompt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDeal}
                className="spring-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Spin the Queer Wheel</span>
              </button>

              <button
                type="button"
                onClick={handleDeal}
                className="spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium bg-[#FFFFFF]/90 text-[#1E2620] border border-[#1E2620]/15 hover:bg-[#FFFFFF] whitespace-nowrap"
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
                <span>Shuffle Again</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(activeCard.id)}
                aria-pressed={isSaved}
                className={`spring-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap border ${
                  isSaved
                    ? 'bg-[#FFFFFF] text-[#254D32] border-[#254D32]/30'
                    : 'bg-[#FFFFFF]/75 text-[#1E2620] border-[#1E2620]/15 hover:bg-[#FFFFFF]'
                }`}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Saved to My List</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" aria-hidden="true" />
                    <span>Save to My List</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] p-6 bg-[#FCF9F3] border border-[#1E2620]/10 text-center space-y-3">
            <p className="font-display text-xl text-[#1E2620]">
              No frolics match that exact combo yet.
            </p>
            <p className="text-sm text-[#5A665D]">
              Try loosening your budget or energy level to bring cards back into the deck.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="spring-btn px-4 py-2 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3]"
            >
              Reset Spinner Filters
            </button>
          </div>
        )}

        {/* Expandable Saved List */}
        {showSavedList && (
          <div className="pt-4 border-t border-[#1E2620]/10 space-y-3">
            <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
              Your Saved Frolics ({savedIdeas.length})
            </p>
            {savedIdeas.length === 0 ? (
              <p className="text-sm text-[#5A665D]">
                Nothing saved yet—don’t worry, commitment is scary.
              </p>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedIdeas.map((idea) => (
                  <li
                    key={idea.id}
                    className="flex items-start justify-between gap-3 rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/10 p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-[#1E2620]">{idea.title}</p>
                      <p className="text-xs text-[#5A665D] mt-0.5">
                        {idea.vibe} · {idea.budget} · {idea.duration}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(idea.id)}
                      aria-label={`Remove saved frolic '${idea.title}'`}
                      className="p-1.5 rounded-full text-[#5A665D] hover:text-[#7D2E3B] hover:bg-[#FCE8EA]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
