import { useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { BlogTone, EventTone, Hangout, TabId, ZineArticle } from '../types/frolic';
import { filterArticles, filterHangouts, getAttendeeCount } from '../utils/frolicLogic';
import { FrolicSpinnerWidget } from '../components/FrolicSpinnerWidget';
import { HangoutCard } from '../components/HangoutCard';
import {
  HeroPicnicScene,
  HeroRainbowUnderline,
  WavyDivider,
  ZineArtwork,
} from '../components/Illustrations';

interface HomeViewProps {
  hangouts: Hangout[];
  rsvpIds: string[];
  articles: ZineArticle[];
  savedFrolicIds: string[];
  onToggleRsvp: (hangoutId: string) => void;
  onAddPotluck: (hangoutId: string, item: string) => { valid: boolean; error?: string };
  onRemovePotluck: (hangoutId: string, potluckId: string) => void;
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
  onAddPotluck,
  onRemovePotluck,
  onToggleSaveFrolic,
  onNavigate,
  onOpenArticle,
}: HomeViewProps) {
  const [eventToneFilter, setEventToneFilter] = useState<EventTone | 'All'>('All');
  const [blogToneFilter, setBlogToneFilter] = useState<BlogTone | 'All'>('All');

  const previewEvents = useMemo(
    () => filterHangouts(hangouts, '', 'All', eventToneFilter).slice(0, 4),
    [hangouts, eventToneFilter],
  );

  const filteredBlog = useMemo(
    () => filterArticles(articles, 'All', blogToneFilter),
    [articles, blogToneFilter],
  );

  const featuredPost = filteredBlog[0] ?? null;
  const recentPosts = filteredBlog.slice(1, 5);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* 1. Joyful Rainbow-Rich Hero Section */}
      <section className="hero-sunlit-wash rounded-[32px] border-[1.5px] border-[#1E2620]/9 p-6 sm:p-10 lg:p-12 shadow-[0_12px_32px_-16px_rgba(30,38,32,0.1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div>
              <span className="inline-block font-mono-stamp text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full rainbow-pill-bg text-[#1E2620] border border-[#1E2620]/12 -rotate-1">
                BENGALURU’S QUEER LIVING ROOM · NO STRAIGHT ANSWERS
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.09] tracking-tight text-[#1E2620] headline-balance">
              Come out.{' '}
              <span className="inline-block align-baseline">
                <em className="italic font-semibold hero-rainbow-text">Stay a while.</em>
                <HeroRainbowUnderline />
              </span>{' '}
              Make it a whole thing.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#5A665D] max-w-xl">
              Events, honest essays, and low-pressure mischief for queer folks and friends—spanning
              lazy Sunday picnics, filter-kaapi debates, and the serious conversations that actually
              hold us together.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('events')}
                  className="spring-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-[15px] font-semibold bg-[#2E2338] text-[#FCF9F3] hover:bg-[#3F314D] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="spring-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-[15px] font-semibold bg-[#FDF3D7] text-[#6E5010] border-[1.5px] border-[#6E5010]/20 hover:bg-[#fae9bc] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
                >
                  <span>Read the Blog</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('playground')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5A665D] hover:text-[#4B3073] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Or jump straight to the Playground &amp; Queer Wheel →</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroPicnicScene />
          </div>
        </div>
      </section>

      {/* 2. Upcoming Events (Directly Under the Hero!) */}
      <section aria-labelledby="home-events-heading" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#254D32]">
              Bengaluru &amp; Online Gatherings
            </p>
            <h2
              id="home-events-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
            >
              Upcoming Events
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Filter upcoming events by tone"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/10"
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
                  aria-pressed={eventToneFilter === opt.id}
                  onClick={() => setEventToneFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    eventToneFilter === opt.id
                      ? 'bg-[#1E2620] text-[#FCF9F3]'
                      : 'text-[#5A665D] hover:text-[#1E2620]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#1E2620] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 hover:border-[#1E2620]/25 whitespace-nowrap"
            >
              <span>All Events ({hangouts.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {previewEvents.map((hangout) => (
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
      </section>

      <WavyDivider />

      {/* 3. Featured & Recent Blog Posts (Right Below Events!) */}
      <section aria-labelledby="home-blog-heading" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#4B3073]">
              Essays, City Notes &amp; Honest Care
            </p>
            <h2
              id="home-blog-heading"
              className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1E2620] headline-balance"
            >
              The Blog
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Filter blog posts by tone"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/10"
            >
              {(
                [
                  { id: 'All', label: 'All' },
                  { id: 'light-punny', label: '✨ Light & Punny' },
                  { id: 'real-talk', label: '🕯️ Real Talk' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={blogToneFilter === opt.id}
                  onClick={() => setBlogToneFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    blogToneFilter === opt.id
                      ? 'bg-[#1E2620] text-[#FCF9F3]'
                      : 'text-[#5A665D] hover:text-[#1E2620]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-[#1E2620] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 hover:border-[#1E2620]/25 whitespace-nowrap"
            >
              <span>All Posts ({articles.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 1 Wide Featured Essay Card */}
        {featuredPost && (
          <article
            className={`zine-card rounded-[28px] overflow-hidden ${
              featuredPost.tone === 'real-talk' ? 'grounded-card-hover' : 'rainbow-card-hover'
            }`}
          >
            <div
              className={`h-[4px] w-full ${
                featuredPost.tone === 'real-talk' ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'
              }`}
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5">
                <ZineArtwork variant={featuredPost.illustration} className="h-52 lg:h-full min-h-[220px]" />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                        featuredPost.tone === 'real-talk'
                          ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/18'
                          : 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/18'
                      }`}
                    >
                      <span aria-hidden="true">
                        {featuredPost.tone === 'real-talk' ? '🕯️' : '✨'}
                      </span>
                      <span>
                        {featuredPost.tone === 'real-talk' ? 'Real Talk' : 'Light & Punny'}
                      </span>
                    </span>
                    <span className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                      Featured Essay · {featuredPost.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#1E2620] headline-balance">
                    {featuredPost.title}
                  </h3>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#5A665D]">
                    {featuredPost.subtitle}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-[#5A665D]">
                    By {featuredPost.author} · {featuredPost.readTime}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(featuredPost.id)}
                    className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]"
                  >
                    <span>Read Essay</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 2-Column Grid of Recent Posts */}
        {recentPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentPosts.map((article) => {
              const isRealTalk = article.tone === 'real-talk';
              return (
                <article
                  key={article.id}
                  className={`zine-card rounded-[26px] overflow-hidden flex flex-col justify-between ${
                    isRealTalk ? 'grounded-card-hover' : 'rainbow-card-hover'
                  }`}
                >
                  <div>
                    <div
                      className={`h-[4px] w-full ${
                        isRealTalk ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'
                      }`}
                      aria-hidden="true"
                    />
                    <ZineArtwork variant={article.illustration} className="h-40" />
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                            isRealTalk
                              ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/18'
                              : 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/18'
                          }`}
                        >
                          <span aria-hidden="true">{isRealTalk ? '🕯️' : '✨'}</span>
                          <span>{isRealTalk ? 'Real Talk' : 'Light & Punny'}</span>
                        </span>
                        <span className="text-xs text-[#5A665D]">{article.category}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#1E2620] headline-balance">
                        {article.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#5A665D]">
                        {article.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#5A665D]">
                      By {article.author} · {article.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="spring-btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E2620] hover:text-[#4B3073] whitespace-nowrap"
                    >
                      <span>Read Post</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <WavyDivider />

      {/* 4. Sleek Compact Frolic Idea Strip (Lower Home) */}
      <section aria-label="Quick Frolic Idea Generator">
        <FrolicSpinnerWidget
          savedFrolicIds={savedFrolicIds}
          onToggleSave={onToggleSaveFrolic}
          strip
          onOpenPlayground={() => onNavigate('playground')}
        />
      </section>
    </div>
  );
}
