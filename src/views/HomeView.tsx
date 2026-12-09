import { ArrowRight, Sparkles } from 'lucide-react';
import type { Hangout, TabId, ZineArticle } from '../types/frolic';
import { getAttendeeCount } from '../utils/frolicLogic';
import { FrolicSpinnerWidget } from '../components/FrolicSpinnerWidget';
import { HangoutCard } from '../components/HangoutCard';
import { HeroPicnicScene, WavyDivider, ZineArtwork } from '../components/Illustrations';

interface HomeViewProps {
  hangouts: Hangout[];
  rsvpIds: string[];
  articles: ZineArticle[];
  savedFrolicIds: string[];
  onToggleRsvp: (hangoutId: string) => void;
  onToggleSaveFrolic: (frolicId: string) => void;
  onNavigate: (tab: TabId) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomeView({
  hangouts,
  rsvpIds,
  articles,
  savedFrolicIds,
  onToggleRsvp,
  onToggleSaveFrolic,
  onNavigate,
  onOpenArticle,
}: HomeViewProps) {
  const previewHangouts = hangouts.slice(0, 3);
  const featuredArticles = articles.slice(0, 2);

  const scrollToSpinner = () => {
    const el = document.getElementById('home-frolic-spinner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Joyful Hero Section */}
      <section className="hero-sunlit-wash rounded-[32px] border-[1.5px] border-[#1E2620]/9 p-6 sm:p-10 lg:p-12 shadow-[0_12px_32px_-16px_rgba(30,38,32,0.1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div>
              <span className="inline-block font-mono-stamp text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FDF3D7] text-[#6E5010] border border-[#6E5010]/15 -rotate-2">
                NO GATEKEEPING · ALL JOY
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.08] tracking-tight text-[#1E2620] headline-balance">
              Gather softly. <em className="italic font-normal text-[#4B3073]">Play loudly.</em> Find
              your people.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5A665D] max-w-xl">
              Welcome to a warm Sunday corner of the internet made for queer folks, creatives, and
              gentle rebels. Discover low-pressure park hangouts, linger over joyful print-zine
              dispatches, and spin up spontaneous adventures whenever you need a lift.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('hangouts')}
                className="spring-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-[15px] font-semibold bg-[#2E2338] text-[#FCF9F3] hover:bg-[#3F314D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
              >
                <span>Browse Hangouts</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToSpinner}
                className="spring-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-[15px] font-semibold bg-[#FDF3D7] text-[#6E5010] border-[1.5px] border-[#6E5010]/20 hover:bg-[#fae9bc] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
              >
                <span>Spin a Frolic Idea</span>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroPicnicScene />
          </div>
        </div>
      </section>

      {/* Featured Frolic Idea Spinner */}
      <section id="home-frolic-spinner" className="scroll-mt-24">
        <FrolicSpinnerWidget
          savedFrolicIds={savedFrolicIds}
          onToggleSave={onToggleSaveFrolic}
        />
      </section>

      <WavyDivider />

      {/* Upcoming Hangouts Preview (3 Cards) */}
      <section aria-labelledby="home-hangouts-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#254D32]">
              The Picnic Board
            </p>
            <h2
              id="home-hangouts-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
            >
              Upcoming low-pressure hangouts
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hangouts')}
            className="spring-btn self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#1E2620] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 hover:border-[#1E2620]/25 whitespace-nowrap"
          >
            <span>All Hangouts ({hangouts.length})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewHangouts.map((hangout) => (
            <HangoutCard
              key={hangout.id}
              hangout={hangout}
              isGoing={rsvpIds.includes(hangout.id)}
              attendeeCount={getAttendeeCount(hangout, rsvpIds)}
              onToggleRsvp={onToggleRsvp}
              compact
            />
          ))}
        </div>
      </section>

      <WavyDivider />

      {/* Latest From the Zine (2 Featured Editorial Cards) */}
      <section aria-labelledby="home-zine-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#7D2E3B]">
              The Dispatch
            </p>
            <h2
              id="home-zine-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
            >
              Latest from the sunlit zine
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('zine')}
            className="spring-btn self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#1E2620] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 hover:border-[#1E2620]/25 whitespace-nowrap"
          >
            <span>Read Full Zine</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="zine-card zine-card-interactive rounded-[28px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ZineArtwork variant={article.illustration} className="h-44 sm:h-48" />
                <div className="p-6 space-y-3">
                  <p className="text-xs font-medium text-[#5A665D]">
                    <span>{article.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>By {article.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{article.readTime}</span>
                  </p>
                  <h3 className="font-display text-2xl font-semibold leading-snug text-[#1E2620] headline-balance">
                    {article.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5A665D]">{article.subtitle}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article.id)}
                  className="spring-btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E2620] hover:text-[#4B3073] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] rounded-lg"
                >
                  <span>Open in Zine Reader</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
