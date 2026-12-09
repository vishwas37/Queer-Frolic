import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, PenLine } from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type { ArticleReactionsState, BlogTone, ZineArticle, ZineCategory } from '../types/frolic';
import {
  filterArticles,
  formatArticleAsMarkdown,
  parseArticleMarkdown,
} from '../utils/frolicLogic';
import { ZineArtwork } from '../components/Illustrations';

interface ZineViewProps {
  articles: ZineArticle[];
  selectedArticleId: string | null;
  onSelectArticle: (articleId: string | null) => void;
  articleReactions: Record<string, ArticleReactionsState>;
  onToggleReaction: (articleId: string, key: keyof ArticleReactionsState) => void;
  onOpenWriteStudio: () => void;
}

const CATEGORIES: (ZineCategory | 'All')[] = [
  'All',
  'Queer Joy',
  'Community Care',
  'City Guides',
  'Housing & Rights',
  'Creative Mischief',
];

type FontSizeOption = 'sm' | 'md' | 'lg';

export function ZineView({
  articles,
  selectedArticleId,
  onSelectArticle,
  articleReactions,
  onToggleReaction,
  onOpenWriteStudio,
}: ZineViewProps) {
  const [activeTone, setActiveTone] = useState<BlogTone | 'All'>('All');
  const [activeCategory, setActiveCategory] = useState<ZineCategory | 'All'>('All');
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [readProgress, setReadProgress] = useState(0);

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) ?? null,
    [articles, selectedArticleId],
  );

  const visibleArticles = useMemo(
    () => filterArticles(articles, activeCategory, activeTone),
    [articles, activeCategory, activeTone],
  );

  // Rainbow reading progress bar inside Blog Reader
  useEffect(() => {
    if (!selectedArticle) {
      setReadProgress(0);
      return;
    }
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100)));
      setReadProgress(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedArticle]);

  const handleDownloadMarkdown = (article: ZineArticle) => {
    const md = formatArticleAsMarkdown(article);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const slug = article.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${slug || 'queer-frolic-post'}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  if (selectedArticle) {
    const isRealTalk = selectedArticle.tone === 'real-talk';
    const reactions: ArticleReactionsState = articleReactions[selectedArticle.id] ?? {
      loved: false,
      localOrResonant: false,
      needed: false,
      saved: false,
    };
    const tint = PASTEL_TINT_STYLES[selectedArticle.tint] ?? PASTEL_TINT_STYLES.coral;
    const blocks = parseArticleMarkdown(selectedArticle.bodyMarkdown);
    const proseSizeClass =
      fontSize === 'sm'
        ? 'text-[15px] leading-[1.78]'
        : fontSize === 'lg'
          ? 'text-[19px] leading-[1.86]'
          : 'text-[17px] leading-[1.82]';

    let seenFirstParagraph = false;

    return (
      <article className="space-y-6">
        {/* Reading Progress Rainbow Bar */}
        <div
          className="fixed top-[6px] left-0 right-0 h-[3px] z-40 pointer-events-none bg-transparent"
          aria-hidden="true"
        >
          <div
            className={`h-full transition-[width] duration-150 ${
              isRealTalk ? 'bg-[#4B3073]' : 'rainbow-top-stripe'
            }`}
            style={{ width: `${readProgress}%` }}
          />
        </div>

        {/* Top Reader Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="spring-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 text-[#1E2620] hover:border-[#1E2620]/25"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to The Blog</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Adjust reading font size"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/10"
            >
              {(
                [
                  { id: 'sm', label: 'A-' },
                  { id: 'md', label: 'A' },
                  { id: 'lg', label: 'A+' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={fontSize === opt.id}
                  aria-label={`Set font size ${opt.id === 'sm' ? 'small' : opt.id === 'lg' ? 'large' : 'medium'}`}
                  onClick={() => setFontSize(opt.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    fontSize === opt.id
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
              onClick={() => handleDownloadMarkdown(selectedArticle)}
              className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#FCF9F3] border-[1.5px] border-[#1E2620]/15 text-[#1E2620] hover:bg-[#FDF3D7]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download .md</span>
            </button>
          </div>
        </div>

        {/* Distraction-Free Editorial Reader Surface (Strict readability guardrail) */}
        <div className="zine-card rounded-[32px] overflow-hidden bg-[#FFFFFF]">
          <div
            className={`h-[5px] w-full ${isRealTalk ? 'bg-[#4B3073]/80' : 'rainbow-top-stripe'}`}
            aria-hidden="true"
          />
          <ZineArtwork variant={selectedArticle.illustration} className="h-52 sm:h-64" />

          <div className="px-6 py-8 sm:px-12 sm:py-12 max-w-[65ch] mx-auto space-y-6">
            <header className="space-y-4 pb-6 border-b border-[#1E2620]/10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                    isRealTalk
                      ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/20'
                      : 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/20'
                  }`}
                >
                  <span aria-hidden="true">{isRealTalk ? '🕯️' : '✨'}</span>
                  <span>{isRealTalk ? 'Real Talk' : 'Light & Punny'}</span>
                </span>
                <span className="font-mono-stamp text-xs uppercase tracking-wider text-[#5A665D]">
                  {selectedArticle.category} · {selectedArticle.publishedDate}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#1E2620] headline-balance">
                {selectedArticle.title}
              </h1>
              <p className="font-display italic text-lg sm:text-xl text-[#5A665D] leading-relaxed">
                {selectedArticle.subtitle}
              </p>
              <p className="text-sm font-medium text-[#1E2620]">
                Written by {selectedArticle.author} ·{' '}
                <span className="text-[#5A665D] font-normal">{selectedArticle.readTime}</span>
              </p>
            </header>

            <div className={`space-y-5 text-[#1E2620]/92 ${proseSizeClass}`}>
              {blocks.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <h2
                      key={`h-${index}`}
                      className="font-display text-2xl sm:text-[26px] font-semibold text-[#1E2620] pt-4 headline-balance"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'quote') {
                  return (
                    <blockquote
                      key={`q-${index}`}
                      className="my-7 rounded-[24px] px-6 py-6 sm:px-8 sm:py-7 text-center border"
                      style={{
                        backgroundColor: isRealTalk ? '#F6F3FB' : tint.bg,
                        borderColor: isRealTalk ? 'rgba(75, 48, 115, 0.16)' : tint.border,
                        color: isRealTalk ? '#382557' : tint.ink,
                      }}
                    >
                      <p className="font-display italic text-xl sm:text-2xl leading-relaxed">
                        “{block.text}”
                      </p>
                    </blockquote>
                  );
                }

                if (block.type === 'list') {
                  return (
                    <ul key={`l-${index}`} className="space-y-2.5 pl-5 list-disc marker:text-[#5A665D]">
                      {block.items.map((item, i) => (
                        <li key={i} className="pl-1">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }

                const isOpening = !seenFirstParagraph;
                seenFirstParagraph = true;
                return (
                  <p
                    key={`p-${index}`}
                    className={
                      isOpening
                        ? 'first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#1E2620]'
                        : ''
                    }
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>

            {/* Tone-Adapted Tactile Reaction Pills */}
            <footer className="pt-8 mt-8 border-t border-[#1E2620]/10 space-y-4">
              <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                {isRealTalk ? 'If this resonated with you' : 'Leave a little warmth'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  aria-pressed={reactions.loved}
                  onClick={() => onToggleReaction(selectedArticle.id, 'loved')}
                  className={`spring-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${
                    reactions.loved
                      ? 'rainbow-pill-bg text-[#1E2620] border-[#1E2620]/25 font-semibold'
                      : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/12 hover:bg-[#FDF3D7]/60'
                  }`}
                >
                  <span aria-hidden="true">🌈</span>
                  <span>Loved this</span>
                  <span className="font-mono-stamp text-xs">
                    {selectedArticle.baseLoved + (reactions.loved ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={reactions.localOrResonant}
                  onClick={() => onToggleReaction(selectedArticle.id, 'localOrResonant')}
                  className={`spring-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${
                    reactions.localOrResonant
                      ? 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/30 font-semibold'
                      : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/12 hover:bg-[#FDF3D7]/60'
                  }`}
                >
                  <span aria-hidden="true">{isRealTalk ? '🕯️' : '☕'}</span>
                  <span>{isRealTalk ? 'Deeply resonant' : 'Felt so BLR'}</span>
                  <span className="font-mono-stamp text-xs">
                    {selectedArticle.baseLocalOrResonant + (reactions.localOrResonant ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={reactions.needed}
                  onClick={() => onToggleReaction(selectedArticle.id, 'needed')}
                  className={`spring-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${
                    reactions.needed
                      ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/30 font-semibold'
                      : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/12 hover:bg-[#F1EAFC]/60'
                  }`}
                >
                  <span aria-hidden="true">🤍</span>
                  <span>Needed this today</span>
                  <span className="font-mono-stamp text-xs">
                    {selectedArticle.baseNeededToday + (reactions.needed ? 1 : 0)}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={reactions.saved}
                  onClick={() => onToggleReaction(selectedArticle.id, 'saved')}
                  className={`spring-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${
                    reactions.saved
                      ? 'bg-[#E7F2EA] text-[#254D32] border-[#254D32]/30 font-semibold'
                      : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/12 hover:bg-[#E7F2EA]/60'
                  }`}
                >
                  <span aria-hidden="true">📌</span>
                  <span>{reactions.saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </footer>
          </div>
        </div>
      </article>
    );
  }

  // Blog Index View
  const leadArticle = visibleArticles[0] ?? null;
  const remainingArticles = visibleArticles.slice(1);

  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FCE8EA] text-[#7D2E3B] -rotate-1">
            THE BLOG · LIGHT &amp; PUNNY + REAL TALK
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
            The Blog
          </h1>
          <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
            Half affectionate Bengaluru mischief over filter kaapi, half honest essays on safe
            housing, chosen family, and holding grief beside joy.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenWriteStudio}
          className="spring-btn self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap shrink-0"
        >
          <PenLine className="w-4 h-4" aria-hidden="true" />
          <span>Write a Blog Post</span>
        </button>
      </section>

      {/* Dual-Tone Filter + Category Pills */}
      <section aria-label="Filter blog posts" className="space-y-3">
        <div
          role="group"
          aria-label="Filter blog posts by tone"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/10"
        >
          {(
            [
              { id: 'All', label: 'All Posts' },
              { id: 'light-punny', label: '✨ Light & Punny' },
              { id: 'real-talk', label: '🕯️ Real Talk' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              aria-pressed={activeTone === opt.id}
              onClick={() => setActiveTone(opt.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                activeTone === opt.id
                  ? 'bg-[#1E2620] text-[#FCF9F3]'
                  : 'text-[#5A665D] hover:text-[#1E2620]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Filter blog posts by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#4B3073] text-[#FCF9F3]'
                    : 'bg-[#FFFFFF] text-[#1E2620] border-[1.5px] border-[#1E2620]/10 hover:bg-[#FCE8EA]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Article Listing */}
      {visibleArticles.length === 0 ? (
        <div className="zine-card rounded-[28px] p-10 text-center space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
            No posts match that tone &amp; category combo yet
          </h2>
          <p className="text-sm text-[#5A665D]">
            Clear your filters to browse all essays—or draft one yourself in the Write Studio.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveTone('All');
                setActiveCategory('All');
              }}
              className="spring-btn px-4 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3]"
            >
              Show All Posts
            </button>
            <button
              type="button"
              onClick={onOpenWriteStudio}
              className="spring-btn px-4 py-2.5 rounded-full text-sm font-semibold bg-[#FDF3D7] text-[#6E5010]"
            >
              Write in Studio
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Featured Lead Post */}
          {leadArticle && (
            <article
              className={`zine-card rounded-[28px] overflow-hidden ${
                leadArticle.tone === 'real-talk' ? 'grounded-card-hover' : 'rainbow-card-hover'
              }`}
            >
              <div
                className={`h-[4px] w-full ${
                  leadArticle.tone === 'real-talk' ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'
                }`}
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5">
                  <ZineArtwork variant={leadArticle.illustration} className="h-52 lg:h-full min-h-[220px]" />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                          leadArticle.tone === 'real-talk'
                            ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]/18'
                            : 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/18'
                        }`}
                      >
                        <span aria-hidden="true">
                          {leadArticle.tone === 'real-talk' ? '🕯️' : '✨'}
                        </span>
                        <span>
                          {leadArticle.tone === 'real-talk' ? 'Real Talk' : 'Light & Punny'}
                        </span>
                      </span>
                      <span className="text-xs font-medium text-[#5A665D]">
                        {leadArticle.category} · {leadArticle.publishedDate}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#1E2620] headline-balance">
                      {leadArticle.title}
                    </h2>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[#5A665D]">
                      {leadArticle.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#5A665D]">
                      By {leadArticle.author} · {leadArticle.readTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectArticle(leadArticle.id);
                        window.scrollTo({ top: 0, behavior: 'auto' });
                      }}
                      className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]"
                    >
                      <span>Read Post</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 2-Column Grid of Remaining Posts */}
          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {remainingArticles.map((article) => {
                const reactions = articleReactions[article.id];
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
                      <ZineArtwork variant={article.illustration} className="h-44" />
                      <div className="p-6 space-y-3">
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
                          <span className="text-xs text-[#5A665D]">
                            {article.category}
                            {reactions?.saved ? ' · Saved' : ''}
                          </span>
                        </div>
                        <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#1E2620] headline-balance">
                          {article.title}
                        </h2>
                        <p className="text-[15px] leading-relaxed text-[#5A665D]">
                          {article.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#5A665D]">
                        By {article.author} · {article.readTime}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectArticle(article.id);
                          window.scrollTo({ top: 0, behavior: 'auto' });
                        }}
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
        </div>
      )}
    </div>
  );
}
