import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, PenLine } from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type { ArticleReactionsState, ZineArticle, ZineCategory } from '../types/frolic';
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
  onToggleReaction: (articleId: string, key: 'warmed' | 'needed' | 'saved') => void;
  onOpenWriteStudio: () => void;
}

const CATEGORIES: (ZineCategory | 'All')[] = [
  'All',
  'Queer Joy',
  'Slow Living',
  'Field Guides',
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
  const [activeCategory, setActiveCategory] = useState<ZineCategory | 'All'>('All');
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) ?? null,
    [articles, selectedArticleId],
  );

  const visibleArticles = useMemo(
    () => filterArticles(articles, activeCategory),
    [articles, activeCategory],
  );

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
    anchor.download = `${slug || 'queer-frolic-dispatch'}.md`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  if (selectedArticle) {
    const reactions = articleReactions[selectedArticle.id] ?? {
      warmed: false,
      needed: false,
      saved: false,
    };
    const tint = PASTEL_TINT_STYLES[selectedArticle.tint] ?? PASTEL_TINT_STYLES.coral;
    const blocks = parseArticleMarkdown(selectedArticle.bodyMarkdown);
    const proseSizeClass =
      fontSize === 'sm'
        ? 'text-[15px] leading-[1.75]'
        : fontSize === 'lg'
          ? 'text-[19px] leading-[1.85]'
          : 'text-[17px] leading-[1.8]';

    let seenFirstParagraph = false;

    return (
      <article className="space-y-8">
        {/* Top Reader Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="spring-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 text-[#1E2620] hover:border-[#1E2620]/25"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to The Dispatch</span>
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

        {/* Distraction-Free Reader Surface */}
        <div className="zine-card rounded-[32px] overflow-hidden">
          <ZineArtwork variant={selectedArticle.illustration} className="h-52 sm:h-64" />

          <div className="px-6 py-8 sm:px-12 sm:py-12 max-w-[65ch] mx-auto space-y-6">
            <header className="space-y-4 pb-6 border-b border-[#1E2620]/10">
              <p className="font-mono-stamp text-xs uppercase tracking-wider text-[#5A665D]">
                {selectedArticle.category} · {selectedArticle.publishedDate} · {selectedArticle.readTime}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#1E2620] headline-balance">
                {selectedArticle.title}
              </h1>
              <p className="font-display italic text-lg sm:text-xl text-[#5A665D] leading-relaxed">
                {selectedArticle.subtitle}
              </p>
              <p className="text-sm font-medium text-[#1E2620]">
                Written by {selectedArticle.author}
              </p>
            </header>

            <div className={`space-y-5 text-[#1E2620]/90 ${proseSizeClass}`}>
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
                        backgroundColor: tint.bg,
                        borderColor: tint.border,
                        color: tint.ink,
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

            {/* Tactile Reaction Pills */}
            <footer className="pt-8 mt-8 border-t border-[#1E2620]/10 space-y-4">
              <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                Leave a little warmth
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  aria-pressed={reactions.warmed}
                  onClick={() => onToggleReaction(selectedArticle.id, 'warmed')}
                  className={`spring-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${
                    reactions.warmed
                      ? 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]/30 font-semibold'
                      : 'bg-[#FCF9F3] text-[#1E2620] border-[#1E2620]/12 hover:bg-[#FDF3D7]/60'
                  }`}
                >
                  <span aria-hidden="true">🌻</span>
                  <span>Warmed my heart</span>
                  <span className="font-mono-stamp text-xs">
                    {selectedArticle.baseWarmHearts + (reactions.warmed ? 1 : 0)}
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
                  <span aria-hidden="true">✨</span>
                  <span>Needed this</span>
                  <span className="font-mono-stamp text-xs">
                    {selectedArticle.baseNeededThis + (reactions.needed ? 1 : 0)}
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

  // Zine Index View
  return (
    <div className="space-y-8">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FCE8EA] text-[#7D2E3B] -rotate-1">
            THE DISPATCH · PRINT-STYLE ESSAYS
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
            Queer Frolic Zine
          </h1>
          <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
            Calm, unhurried essays on soft community, introvert-friendly hosting, city walks, and
            playful resistance.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenWriteStudio}
          className="spring-btn self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32] whitespace-nowrap shrink-0"
        >
          <PenLine className="w-4 h-4" aria-hidden="true" />
          <span>Publish an Essay</span>
        </button>
      </section>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter zine essays by category"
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
                  ? 'bg-[#1E2620] text-[#FCF9F3]'
                  : 'bg-[#FFFFFF] text-[#1E2620] border-[1.5px] border-[#1E2620]/10 hover:bg-[#FCE8EA]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Article Listing */}
      {visibleArticles.length === 0 ? (
        <div className="zine-card rounded-[28px] p-10 text-center space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
            No dispatches in “{activeCategory}” yet
          </h2>
          <p className="text-sm text-[#5A665D]">
            Be the first to publish a piece in this category from the Write Studio, or view all
            essays.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="spring-btn px-4 py-2.5 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3]"
            >
              Show All Essays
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleArticles.map((article, idx) => {
            const reactions = articleReactions[article.id];
            const isLead = idx === 0 && visibleArticles.length > 1;
            return (
              <article
                key={article.id}
                className={`zine-card zine-card-interactive rounded-[28px] overflow-hidden flex flex-col justify-between ${
                  isLead ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <ZineArtwork
                    variant={article.illustration}
                    className={isLead ? 'h-52 sm:h-60' : 'h-44'}
                  />
                  <div className="p-6 space-y-3">
                    <p className="text-xs font-medium text-[#5A665D]">
                      <span>{article.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>By {article.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{article.readTime}</span>
                      {reactions?.saved && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="text-[#254D32] font-semibold">Saved</span>
                        </>
                      )}
                    </p>
                    <h2
                      className={`font-display font-semibold leading-snug text-[#1E2620] headline-balance ${
                        isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                      }`}
                    >
                      {article.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#5A665D]">{article.subtitle}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="spring-btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E2620] hover:text-[#4B3073]"
                  >
                    <span>Read Dispatch</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono-stamp text-xs text-[#5A665D]">
                    🌻 {article.baseWarmHearts + (reactions?.warmed ? 1 : 0)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
