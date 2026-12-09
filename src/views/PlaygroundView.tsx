import { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import { FLAG_PALETTES, GACHAPON_AFFIRMATIONS, PASTEL_TINT_STYLES } from '../data/seedData';
import type { Affirmation, FlagThemeId } from '../types/frolic';
import { pickNextAffirmation } from '../utils/frolicLogic';
import { FrolicSpinnerWidget } from '../components/FrolicSpinnerWidget';
import { GachaponIllustration, WavyDivider } from '../components/Illustrations';

interface PlaygroundViewProps {
  flagTheme: FlagThemeId;
  onChangeFlagTheme: (theme: FlagThemeId) => void;
  savedFrolicIds: string[];
  onToggleSaveFrolic: (frolicId: string) => void;
  collectedAffirmationIds: string[];
  onCollectAffirmation: (affirmationId: string) => void;
}

export function PlaygroundView({
  flagTheme,
  onChangeFlagTheme,
  savedFrolicIds,
  onToggleSaveFrolic,
  collectedAffirmationIds,
  onCollectAffirmation,
}: PlaygroundViewProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [currentAffirmation, setCurrentAffirmation] = useState<Affirmation | null>(null);
  const [wobbling, setWobbling] = useState(false);
  const [pullCount, setPullCount] = useState(0);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard API may be restricted in headless contexts; still provide visual feedback.
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1500);
  };

  const handleDispenseCapsule = () => {
    setWobbling(true);
    const next = pickNextAffirmation(GACHAPON_AFFIRMATIONS, currentAffirmation?.id ?? null);
    setCurrentAffirmation(next);
    setPullCount((c) => c + 1);
    onCollectAffirmation(next.id);
    window.setTimeout(() => setWobbling(false), 450);
  };

  const collectedAffirmations = collectedAffirmationIds
    .map((id) => GACHAPON_AFFIRMATIONS.find((a) => a.id === id))
    .filter((a): a is Affirmation => Boolean(a));

  return (
    <div className="space-y-12">
      <section className="space-y-2 max-w-2xl">
        <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EAEFFD] text-[#2D3E75] -rotate-1">
          PLAYGROUND · INTERACTIVE TOYS
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
          The Queer Playground
        </h1>
        <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
          Three tiny interactive corners for rainy afternoons: filter the full Frolic deck, inspect
          and apply soft queer flag palettes, or twist the affirmation gachapon.
        </p>
      </section>

      {/* 1. The Full Frolic Generator */}
      <section aria-label="Full Frolic Generator">
        <FrolicSpinnerWidget
          savedFrolicIds={savedFrolicIds}
          onToggleSave={onToggleSaveFrolic}
          expanded
        />
      </section>

      <WavyDivider />

      {/* 2. Queer Flag Palette Lab */}
      <section aria-labelledby="palette-lab-heading" className="space-y-6">
        <div>
          <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#4B3073]">
            Flag Mood Studio
          </p>
          <h2
            id="palette-lab-heading"
            className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
          >
            Queer Flag Palette Lab
          </h2>
          <p className="mt-1.5 text-[15px] text-[#5A665D] max-w-2xl">
            Click any swatch to copy its sunlit hex code, read its story, or apply the palette
            across the entire Queer Frolic experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FLAG_PALETTES.map((palette) => {
            const isActive = palette.id === flagTheme;
            return (
              <article
                key={palette.id}
                className={`zine-card rounded-[26px] p-5 flex flex-col justify-between gap-4 ${
                  isActive ? 'ring-2 ring-[#1E2620]/70' : ''
                }`}
              >
                <div className="space-y-4">
                  {/* Soft Flag Ribbon */}
                  <div className="h-14 rounded-2xl overflow-hidden flex border border-[#1E2620]/10">
                    {palette.colors.map((c) => (
                      <div
                        key={`${palette.id}-${c.name}`}
                        className="flex-1 h-full"
                        style={{ backgroundColor: c.hex }}
                        title={`${c.name} (${c.hex})`}
                      />
                    ))}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#1E2620]">
                      {palette.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5A665D]">
                      {palette.history}
                    </p>
                  </div>

                  {/* Clickable Hex Codes */}
                  <div className="flex flex-wrap gap-1.5">
                    {palette.colors.map((c) => {
                      const wasCopied = copiedHex === c.hex;
                      return (
                        <button
                          key={`${palette.id}-hex-${c.hex}`}
                          type="button"
                          onClick={() => handleCopyHex(c.hex)}
                          aria-label={`Copy ${c.name} color hex ${c.hex}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCF9F3] border border-[#1E2620]/10 text-[11px] font-mono-stamp text-[#1E2620] hover:border-[#1E2620]/30"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-[#1E2620]/15 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{wasCopied ? 'Copied!' : c.hex}</span>
                          {wasCopied ? (
                            <Check className="w-3 h-3 text-[#254D32]" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3 h-3 text-[#5A665D]" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onChangeFlagTheme(palette.id)}
                  aria-pressed={isActive}
                  className={`spring-btn w-full py-2.5 px-4 rounded-full text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#E7F2EA] text-[#254D32] border border-[#254D32]/25'
                      : 'bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]'
                  }`}
                >
                  {isActive ? 'Active Site Theme ✓' : `Apply ${palette.shortName}`}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <WavyDivider />

      {/* 3. Compliment & Affirmation Gachapon */}
      <section aria-labelledby="gachapon-heading" className="zine-card rounded-[32px] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-center space-y-4">
            <GachaponIllustration wobbling={wobbling} />
            <button
              type="button"
              onClick={handleDispenseCapsule}
              className="spring-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] shadow-sm"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Twist for an Affirmation</span>
            </button>
            <p className="font-mono-stamp text-xs text-[#5A665D]">
              {collectedAffirmations.length} / {GACHAPON_AFFIRMATIONS.length} sticker capsules
              collected
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#6E5010]">
                Pocket Pep-Talk Dispenser
              </p>
              <h2
                id="gachapon-heading"
                className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
              >
                Compliment & Affirmation Gachapon
              </h2>
              <p className="mt-1.5 text-[15px] text-[#5A665D]">
                Give the dial a turn whenever you need a warm reminder tucked into your pocket.
              </p>
            </div>

            {currentAffirmation ? (
              (() => {
                const tint = PASTEL_TINT_STYLES[currentAffirmation.tint];
                return (
                  <div
                    key={`${currentAffirmation.id}-${pullCount}`}
                    className="animate-card-deal rounded-[28px] p-6 sm:p-8 border-[1.5px] -rotate-1"
                    style={{
                      backgroundColor: tint.bg,
                      borderColor: tint.border,
                    }}
                  >
                    <span
                      className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFFFFF]/85 mb-3"
                      style={{ color: tint.ink }}
                    >
                      {currentAffirmation.stickerTag}
                    </span>
                    <p className="font-display text-2xl sm:text-[26px] leading-snug text-[#1E2620]">
                      “{currentAffirmation.text}”
                    </p>
                  </div>
                );
              })()
            ) : (
              <div className="rounded-[26px] p-7 bg-[#FCF9F3] border border-dashed border-[#1E2620]/20 text-center">
                <p className="font-display italic text-xl text-[#5A665D]">
                  A pastel sticker capsule is waiting inside—twist the dial to pop one out.
                </p>
              </div>
            )}

            {collectedAffirmations.length > 0 && (
              <div className="pt-2 space-y-2">
                <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                  Recent capsules in your pocket
                </p>
                <div className="flex flex-wrap gap-2">
                  {collectedAffirmations.slice(0, 6).map((aff) => {
                    const style = PASTEL_TINT_STYLES[aff.tint];
                    return (
                      <button
                        key={aff.id}
                        type="button"
                        onClick={() => setCurrentAffirmation(aff)}
                        className="px-3 py-1.5 rounded-full text-xs font-mono-stamp font-medium border transition-transform hover:-translate-y-0.5"
                        style={{
                          backgroundColor: style.bg,
                          color: style.ink,
                          borderColor: style.border,
                        }}
                      >
                        {aff.stickerTag}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
