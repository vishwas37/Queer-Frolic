import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Check,
  Download,
  Edit3,
  FolderArchive,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { PASTEL_TINT_STYLES } from '../data/seedData';
import type {
  AppState,
  ArticleIllustrationKey,
  BlogTone,
  EventTone,
  Hangout,
  HangoutFormat,
  HangoutVibe,
  MetroLine,
  PastelTint,
  ZineArticle,
  ZineCategory,
} from '../types/frolic';
import {
  parseAndValidateBackup,
  parseArticleMarkdown,
  serializeBackup,
} from '../utils/frolicLogic';

export type StudioSubTab = 'event' | 'blog' | 'manage' | 'backup';

interface StudioViewProps {
  state: AppState;
  initialSubTab?: StudioSubTab;
  onSaveHangout: (hangout: Hangout, isEdit: boolean) => void;
  onDeleteHangout: (hangoutId: string) => void;
  onSaveArticle: (article: ZineArticle, isEdit: boolean) => void;
  onDeleteArticle: (articleId: string) => void;
  onDeleteJoyNote: (noteId: string) => void;
  onImportState: (nextState: AppState) => void;
  onResetAll: () => void;
  onOpenEvents: () => void;
  onOpenArticle: (articleId: string) => void;
}

const HANGOUT_FORMATS: HangoutFormat[] = [
  'In-Person Park',
  'Cozy Café',
  'Community Living Room',
  'Garden Studio',
  'Online + Community Room',
  'Online Discord/Watchparty',
];

const HANGOUT_VIBES: HangoutVibe[] = [
  'Outdoors & Picnics',
  'Board Games & Crafts',
  'Books & Poetry',
  'Chai & Walks',
  'Peer Support & Civic',
  'Low-Sensory / Quiet',
];

const ZINE_CATEGORIES: ZineCategory[] = [
  'Queer Joy',
  'Community Care',
  'City Guides',
  'Housing & Rights',
  'Creative Mischief',
];

const ILLUSTRATIONS: { key: ArticleIllustrationKey; label: string }[] = [
  { key: 'meadow-sun', label: 'Rainbow Sunlit Meadow' },
  { key: 'rainy-window', label: 'Rainy Window & Filter Kaapi' },
  { key: 'candle-hearth', label: 'Calm Candle & Botanicals' },
  { key: 'quiet-teacup', label: 'Quiet Book & Teacup' },
  { key: 'paper-kites', label: 'Paper Kites' },
  { key: 'notebook-botanical', label: 'Pastel Notebook' },
];

const TINTS: PastelTint[] = ['sage', 'marigold', 'coral', 'sky', 'lavender'];

export function StudioView({
  state,
  initialSubTab = 'event',
  onSaveHangout,
  onDeleteHangout,
  onSaveArticle,
  onDeleteArticle,
  onDeleteJoyNote,
  onImportState,
  onResetAll,
  onOpenEvents,
  onOpenArticle,
}: StudioViewProps) {
  const [subTab, setSubTab] = useState<StudioSubTab>(initialSubTab);

  // Event Form State
  const [editingHangoutId, setEditingHangoutId] = useState<string | null>(null);
  const [hTitle, setHTitle] = useState('');
  const [hTone, setHTone] = useState<EventTone>('frolic');
  const [hDateSticker, setHDateSticker] = useState('');
  const [hDateTime, setHDateTime] = useState('');
  const [hLocation, setHLocation] = useState('');
  const [hFormat, setHFormat] = useState<HangoutFormat>('In-Person Park');
  const [hHost, setHHost] = useState('');
  const [hMetroLabel, setHMetroLabel] = useState('');
  const [hMetroLine, setHMetroLine] = useState<MetroLine>('purple');
  const [hRainPlan, setHRainPlan] = useState('');
  const [hVibes, setHVibes] = useState<HangoutVibe[]>(['Outdoors & Picnics']);
  const [hAccess, setHAccess] = useState('Step-free access, Quiet corner available, Sober-friendly');
  const [hDescription, setHDescription] = useState('');
  const [hTint, setHTint] = useState<PastelTint>('sage');
  const [hError, setHError] = useState<string | null>(null);
  const [hSuccess, setHSuccess] = useState<string | null>(null);

  // Blog Form State
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [aTitle, setATitle] = useState('');
  const [aSubtitle, setASubtitle] = useState('');
  const [aAuthor, setAAuthor] = useState('');
  const [aTone, setATone] = useState<BlogTone>('light-punny');
  const [aCategory, setACategory] = useState<ZineCategory>('Queer Joy');
  const [aReadTime, setAReadTime] = useState('4 min read · half a filter kaapi');
  const [aPullQuote, setAPullQuote] = useState('');
  const [aIllustration, setAIllustration] = useState<ArticleIllustrationKey>('rainy-window');
  const [aTint, setATint] = useState<PastelTint>('marigold');
  const [aBody, setABody] = useState('');
  const [aPreview, setAPreview] = useState(false);
  const [aError, setAError] = useState<string | null>(null);
  const [aSuccessId, setASuccessId] = useState<string | null>(null);

  // Backup State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [backupFeedback, setBackupFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleVibeSelection = (vibe: HangoutVibe) => {
    setHVibes((prev) =>
      prev.includes(vibe)
        ? prev.length > 1
          ? prev.filter((v) => v !== vibe)
          : prev
        : [...prev, vibe],
    );
  };

  const resetHangoutForm = () => {
    setEditingHangoutId(null);
    setHTitle('');
    setHTone('frolic');
    setHDateSticker('');
    setHDateTime('');
    setHLocation('');
    setHFormat('In-Person Park');
    setHHost('');
    setHMetroLabel('');
    setHMetroLine('purple');
    setHRainPlan('');
    setHVibes(['Outdoors & Picnics']);
    setHAccess('Step-free access, Quiet corner available, Sober-friendly');
    setHDescription('');
    setHTint('sage');
    setHError(null);
  };

  const handleHangoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hTitle.trim() || !hDateTime.trim() || !hLocation.trim() || !hHost.trim() || !hDescription.trim()) {
      setHError('Please fill in the title, date/time, location, host name, and description.');
      return;
    }

    const existing = editingHangoutId
      ? state.hangouts.find((h) => h.id === editingHangoutId)
      : undefined;

    const accessList = hAccess
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const hangoutObj: Hangout = {
      id: existing?.id ?? `event-custom-${Date.now()}`,
      title: hTitle.trim(),
      tone: hTone,
      dateSticker: (hDateSticker.trim() || hDateTime.trim().slice(0, 12)).toUpperCase(),
      dateTime: hDateTime.trim(),
      host: hHost.trim(),
      location: hLocation.trim(),
      format: hFormat,
      nearestMetro: hMetroLabel.trim()
        ? { line: hMetroLine, label: hMetroLabel.trim() }
        : undefined,
      rainPlan: hRainPlan.trim() || undefined,
      accessibilityNotes: accessList.length > 0 ? accessList : ['Sober-friendly & welcoming'],
      vibes: hVibes,
      description: hDescription.trim(),
      baseAttendees: existing?.baseAttendees ?? 1,
      potluckItems: existing?.potluckItems ?? [],
      tint: hTint,
      isCustom: existing ? existing.isCustom : true,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };

    onSaveHangout(hangoutObj, Boolean(existing));
    setHSuccess(existing ? 'Event updated on Upcoming Events.' : 'Event posted to Upcoming Events!');
    resetHangoutForm();
  };

  const startEditingHangout = (hangout: Hangout) => {
    setEditingHangoutId(hangout.id);
    setHTitle(hangout.title);
    setHTone(hangout.tone);
    setHDateSticker(hangout.dateSticker);
    setHDateTime(hangout.dateTime);
    setHLocation(hangout.location);
    setHFormat(hangout.format);
    setHHost(hangout.host);
    setHMetroLabel(hangout.nearestMetro?.label ?? '');
    setHMetroLine(hangout.nearestMetro?.line ?? 'purple');
    setHRainPlan(hangout.rainPlan ?? '');
    setHVibes(hangout.vibes.length > 0 ? hangout.vibes : ['Outdoors & Picnics']);
    setHAccess(hangout.accessibilityNotes.join(', '));
    setHDescription(hangout.description);
    setHTint(hangout.tint);
    setHError(null);
    setHSuccess(null);
    setSubTab('event');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const resetArticleForm = () => {
    setEditingArticleId(null);
    setATitle('');
    setASubtitle('');
    setAAuthor('');
    setATone('light-punny');
    setACategory('Queer Joy');
    setAReadTime('4 min read · half a filter kaapi');
    setAPullQuote('');
    setAIllustration('rainy-window');
    setATint('marigold');
    setABody('');
    setAPreview(false);
    setAError(null);
  };

  const handleToneChangeForBlog = (nextTone: BlogTone) => {
    setATone(nextTone);
    if (nextTone === 'real-talk' && aReadTime.includes('filter kaapi')) {
      setAReadTime('5 min read');
      setAIllustration('candle-hearth');
      setATint('lavender');
    } else if (nextTone === 'light-punny' && aReadTime === '5 min read') {
      setAReadTime('4 min read · half a filter kaapi');
    }
  };

  const handleArticleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!aTitle.trim() || !aSubtitle.trim() || !aBody.trim()) {
      setAError('Please add a title, subtitle, and post body before publishing.');
      return;
    }

    const existing = editingArticleId
      ? state.articles.find((a) => a.id === editingArticleId)
      : undefined;

    const articleObj: ZineArticle = {
      id: existing?.id ?? `blog-custom-${Date.now()}`,
      title: aTitle.trim(),
      subtitle: aSubtitle.trim(),
      author: aAuthor.trim() || 'Community Contributor',
      tone: aTone,
      category: aCategory,
      readTime: aReadTime.trim() || (aTone === 'real-talk' ? '5 min read' : '4 min read'),
      publishedDate:
        existing?.publishedDate ??
        new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      pullQuote: aPullQuote.trim() || aSubtitle.trim(),
      bodyMarkdown: aBody.trim(),
      tint: aTint,
      illustration: aIllustration,
      baseLoved: existing?.baseLoved ?? 1,
      baseLocalOrResonant: existing?.baseLocalOrResonant ?? 1,
      baseNeededToday: existing?.baseNeededToday ?? 1,
      isCustom: existing ? existing.isCustom : true,
    };

    onSaveArticle(articleObj, Boolean(existing));
    setASuccessId(articleObj.id);
    resetArticleForm();
  };

  const startEditingArticle = (article: ZineArticle) => {
    setEditingArticleId(article.id);
    setATitle(article.title);
    setASubtitle(article.subtitle);
    setAAuthor(article.author);
    setATone(article.tone);
    setACategory(article.category);
    setAReadTime(article.readTime);
    setAPullQuote(article.pullQuote);
    setAIllustration(article.illustration);
    setATint(article.tint);
    setABody(article.bodyMarkdown);
    setAError(null);
    setASuccessId(null);
    setSubTab('blog');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExportJson = () => {
    const json = serializeBackup(state);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `queer-frolic-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setBackupFeedback({
      type: 'success',
      message: 'Downloaded your complete Queer Frolic backup (.json).',
    });
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseAndValidateBackup(content);
      if (!parsed.ok) {
        setBackupFeedback({ type: 'error', message: parsed.error });
        return;
      }
      onImportState(parsed.state);
      setBackupFeedback({
        type: 'success',
        message: 'Backup imported! Your events, blog posts, notes, RSVPs, and theme are restored.',
      });
    };
    reader.onerror = () => {
      setBackupFeedback({ type: 'error', message: 'Could not read that file.' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <section className="space-y-2 max-w-2xl">
        <span className="inline-block font-mono-stamp text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full rainbow-pill-bg text-[#1E2620] border border-[#1E2620]/10 -rotate-1">
          ZERO-CODE CREATOR STUDIO · LOCAL-FIRST
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1E2620] headline-balance">
          Host &amp; Write Studio
        </h1>
        <p className="text-[15px] sm:text-base text-[#5A665D] leading-relaxed">
          Post a Frolic or Hold Space event with Metro details, draft a Light &amp; Punny or Real
          Talk blog post, manage your content, or export a portable JSON backup.
        </p>
      </section>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Studio workspace sections"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {(
          [
            { id: 'event', label: editingHangoutId ? 'Edit Event' : 'Post an Event' },
            { id: 'blog', label: editingArticleId ? 'Edit Blog Post' : 'Write a Blog Post' },
            {
              id: 'manage',
              label: `Manage Content (${state.hangouts.length + state.articles.length + state.joyNotes.length})`,
            },
            { id: 'backup', label: 'Backup & Export' },
          ] as const
        ).map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#1E2620] text-[#FCF9F3]'
                  : 'bg-[#FFFFFF] text-[#1E2620] border-[1.5px] border-[#1E2620]/10 hover:bg-[#FDF3D7]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: POST / EDIT EVENT */}
      {subTab === 'event' && (
        <section className="zine-card rounded-[30px] overflow-hidden">
          <div
            className={`h-[4px] w-full ${hTone === 'hold-space' ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'}`}
            aria-hidden="true"
          />
          <form onSubmit={handleHangoutSubmit} className="p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
                {editingHangoutId ? 'Edit Event Details' : 'Post an Event'}
              </h2>
              {editingHangoutId && (
                <button
                  type="button"
                  onClick={resetHangoutForm}
                  className="text-xs font-semibold text-[#5A665D] hover:text-[#1E2620] underline"
                >
                  Cancel editing
                </button>
              )}
            </div>

            {hError && (
              <p role="alert" className="rounded-2xl bg-[#FCE8EA] text-[#7D2E3B] px-4 py-3 text-sm font-medium">
                {hError}
              </p>
            )}

            {hSuccess && (
              <div
                role="status"
                className="rounded-2xl bg-[#E7F2EA] text-[#254D32] px-4 py-3 text-sm font-medium flex flex-wrap items-center justify-between gap-3"
              >
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  {hSuccess}
                </span>
                <button
                  type="button"
                  onClick={onOpenEvents}
                  className="px-3.5 py-1.5 rounded-full bg-[#254D32] text-[#FCF9F3] text-xs font-semibold"
                >
                  View Upcoming Events
                </button>
              </div>
            )}

            {/* Event Tone Selector */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1E2620]">Event Tone *</span>
              <div role="group" aria-label="Choose event tone" className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  aria-pressed={hTone === 'frolic'}
                  onClick={() => setHTone('frolic')}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                    hTone === 'frolic'
                      ? 'rainbow-pill-bg text-[#1E2620] border-[#1E2620]'
                      : 'bg-[#FCF9F3] text-[#5A665D] border-[#1E2620]/12 hover:text-[#1E2620]'
                  }`}
                >
                  🌈 Frolic &amp; Play
                </button>
                <button
                  type="button"
                  aria-pressed={hTone === 'hold-space'}
                  onClick={() => setHTone('hold-space')}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                    hTone === 'hold-space'
                      ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]'
                      : 'bg-[#FCF9F3] text-[#5A665D] border-[#1E2620]/12 hover:text-[#1E2620]'
                  }`}
                >
                  🪷 Hold Space
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-h-title" className="block text-sm font-semibold text-[#1E2620]">
                  Event Title *
                </label>
                <input
                  id="studio-h-title"
                  type="text"
                  value={hTitle}
                  onChange={(e) => setHTitle(e.target.value)}
                  placeholder="e.g. Sunday Origami, Squirrels & Iced Filter Kaapi"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-h-date" className="block text-sm font-semibold text-[#1E2620]">
                  Date &amp; Time *
                </label>
                <input
                  id="studio-h-date"
                  type="text"
                  value={hDateTime}
                  onChange={(e) => setHDateTime(e.target.value)}
                  placeholder="e.g. Sunday, Dec 28 · 4:00 PM – 6:30 PM"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-h-sticker" className="block text-sm font-semibold text-[#1E2620]">
                  Short Date Sticker
                </label>
                <input
                  id="studio-h-sticker"
                  type="text"
                  value={hDateSticker}
                  onChange={(e) => setHDateSticker(e.target.value)}
                  placeholder="e.g. SUN · 28 DEC"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm font-mono-stamp text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-h-host" className="block text-sm font-semibold text-[#1E2620]">
                  Host Name *
                </label>
                <input
                  id="studio-h-host"
                  type="text"
                  value={hHost}
                  onChange={(e) => setHHost(e.target.value)}
                  placeholder="e.g. Priya & Sam"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-h-format" className="block text-sm font-semibold text-[#1E2620]">
                  Gathering Format
                </label>
                <select
                  id="studio-h-format"
                  value={hFormat}
                  onChange={(e) => setHFormat(e.target.value as HangoutFormat)}
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                >
                  {HANGOUT_FORMATS.map((fmt) => (
                    <option key={fmt} value={fmt}>
                      {fmt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-h-location" className="block text-sm font-semibold text-[#1E2620]">
                  Location / Landmark *
                </label>
                <input
                  id="studio-h-location"
                  type="text"
                  value={hLocation}
                  onChange={(e) => setHLocation(e.target.value)}
                  placeholder="e.g. Lalbagh West Gate Lawn (look for the marigold blanket)"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              {/* BLR Nearest Metro & Rain Plan */}
              <div className="space-y-1.5">
                <label htmlFor="studio-h-metro" className="block text-sm font-semibold text-[#1E2620]">
                  Nearest Metro / Transit (optional)
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label="Metro line color"
                    value={hMetroLine}
                    onChange={(e) => setHMetroLine(e.target.value as MetroLine)}
                    className="rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-3 py-3 text-xs font-medium text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                  >
                    <option value="purple">🟣 Purple</option>
                    <option value="green">🟢 Green</option>
                    <option value="bus">🚌 Bus/Auto</option>
                  </select>
                  <input
                    id="studio-h-metro"
                    type="text"
                    value={hMetroLabel}
                    onChange={(e) => setHMetroLabel(e.target.value)}
                    placeholder="e.g. Cubbon Park Metro · 5 min walk"
                    className="flex-1 min-w-0 rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-h-rain" className="block text-sm font-semibold text-[#1E2620]">
                  4 PM Rain Plan (optional)
                </label>
                <input
                  id="studio-h-rain"
                  type="text"
                  value={hRainPlan}
                  onChange={(e) => setHRainPlan(e.target.value)}
                  placeholder="e.g. Rain backup: covered Bandstand pavilion"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <span className="block text-sm font-semibold text-[#1E2620]">Vibe Tags</span>
                <div className="flex flex-wrap gap-2">
                  {HANGOUT_VIBES.map((vibe) => {
                    const selected = hVibes.includes(vibe);
                    return (
                      <button
                        key={vibe}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleVibeSelection(vibe)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors ${
                          selected
                            ? 'bg-[#254D32] text-[#FCF9F3]'
                            : 'bg-[#FCF9F3] text-[#1E2620] border border-[#1E2620]/12 hover:bg-[#E7F2EA]'
                        }`}
                      >
                        {vibe}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-h-access" className="block text-sm font-semibold text-[#1E2620]">
                  Accessibility &amp; Comfort Notes (comma-separated)
                </label>
                <input
                  id="studio-h-access"
                  type="text"
                  value={hAccess}
                  onChange={(e) => setHAccess(e.target.value)}
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-h-desc" className="block text-sm font-semibold text-[#1E2620]">
                  Description *
                </label>
                <textarea
                  id="studio-h-desc"
                  rows={3}
                  value={hDescription}
                  onChange={(e) => setHDescription(e.target.value)}
                  placeholder="Tell folks what to expect, what to bring, and how newcomers will be welcomed..."
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <span className="block text-sm font-semibold text-[#1E2620]">Date Sticker Tint</span>
                <div className="flex items-center gap-2">
                  {TINTS.map((tintKey) => {
                    const style = PASTEL_TINT_STYLES[tintKey];
                    return (
                      <button
                        key={tintKey}
                        type="button"
                        aria-pressed={hTint === tintKey}
                        aria-label={`Select tint ${style.label}`}
                        onClick={() => setHTint(tintKey)}
                        className={`w-8 h-8 rounded-full border-2 ${
                          hTint === tintKey ? 'border-[#1E2620] scale-110' : 'border-[#1E2620]/15'
                        }`}
                        style={{ backgroundColor: style.bg }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="spring-btn px-6 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]"
              >
                {editingHangoutId ? 'Save Event Changes' : 'Publish Event'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 2: WRITE / EDIT BLOG POST */}
      {subTab === 'blog' && (
        <section className="zine-card rounded-[30px] overflow-hidden">
          <div
            className={`h-[4px] w-full ${aTone === 'real-talk' ? 'bg-[#5B4B7A]/70' : 'rainbow-top-stripe'}`}
            aria-hidden="true"
          />
          <form onSubmit={handleArticleSubmit} className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
                {editingArticleId ? 'Edit Blog Post' : 'Write a Blog Post'}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAPreview((p) => !p)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCF9F3] border border-[#1E2620]/15 text-[#1E2620]"
                >
                  {aPreview ? 'Back to Editor' : 'Preview Markdown'}
                </button>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="text-xs font-semibold text-[#5A665D] underline"
                  >
                    Cancel editing
                  </button>
                )}
              </div>
            </div>

            {aError && (
              <p role="alert" className="rounded-2xl bg-[#FCE8EA] text-[#7D2E3B] px-4 py-3 text-sm font-medium">
                {aError}
              </p>
            )}

            {aSuccessId && (
              <div
                role="status"
                className="rounded-2xl bg-[#E7F2EA] text-[#254D32] px-4 py-3 text-sm font-medium flex flex-wrap items-center justify-between gap-3"
              >
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  Published to The Blog!
                </span>
                <button
                  type="button"
                  onClick={() => onOpenArticle(aSuccessId)}
                  className="px-3.5 py-1.5 rounded-full bg-[#254D32] text-[#FCF9F3] text-xs font-semibold"
                >
                  Read Published Post
                </button>
              </div>
            )}

            {/* Blog Tone Selector */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1E2620]">Post Tone *</span>
              <div role="group" aria-label="Choose blog post tone" className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  aria-pressed={aTone === 'light-punny'}
                  onClick={() => handleToneChangeForBlog('light-punny')}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                    aTone === 'light-punny'
                      ? 'bg-[#FDF3D7] text-[#6E5010] border-[#6E5010]'
                      : 'bg-[#FCF9F3] text-[#5A665D] border-[#1E2620]/12 hover:text-[#1E2620]'
                  }`}
                >
                  ✨ Light &amp; Punny
                </button>
                <button
                  type="button"
                  aria-pressed={aTone === 'real-talk'}
                  onClick={() => handleToneChangeForBlog('real-talk')}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                    aTone === 'real-talk'
                      ? 'bg-[#F1EAFC] text-[#4B3073] border-[#4B3073]'
                      : 'bg-[#FCF9F3] text-[#5A665D] border-[#1E2620]/12 hover:text-[#1E2620]'
                  }`}
                >
                  🕯️ Real Talk
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-a-title" className="block text-sm font-semibold text-[#1E2620]">
                  Post Title *
                </label>
                <input
                  id="studio-a-title"
                  type="text"
                  value={aTitle}
                  onChange={(e) => setATitle(e.target.value)}
                  placeholder="e.g. A Love Letter to Neighborhood Filter Kaapi"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-a-subtitle" className="block text-sm font-semibold text-[#1E2620]">
                  Subtitle / Deck *
                </label>
                <input
                  id="studio-a-subtitle"
                  type="text"
                  value={aSubtitle}
                  onChange={(e) => setASubtitle(e.target.value)}
                  placeholder="A one-sentence invitation into your essay..."
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-a-author" className="block text-sm font-semibold text-[#1E2620]">
                  Author Byline
                </label>
                <input
                  id="studio-a-author"
                  type="text"
                  value={aAuthor}
                  onChange={(e) => setAAuthor(e.target.value)}
                  placeholder="e.g. Maya R."
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-a-category" className="block text-sm font-semibold text-[#1E2620]">
                  Category
                </label>
                <select
                  id="studio-a-category"
                  value={aCategory}
                  onChange={(e) => setACategory(e.target.value as ZineCategory)}
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                >
                  {ZINE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-a-readtime" className="block text-sm font-semibold text-[#1E2620]">
                  Read Time
                </label>
                <input
                  id="studio-a-readtime"
                  type="text"
                  value={aReadTime}
                  onChange={(e) => setAReadTime(e.target.value)}
                  placeholder="e.g. 5 min read"
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="studio-a-art" className="block text-sm font-semibold text-[#1E2620]">
                  Header Artwork
                </label>
                <select
                  id="studio-a-art"
                  value={aIllustration}
                  onChange={(e) => setAIllustration(e.target.value as ArticleIllustrationKey)}
                  className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                >
                  {ILLUSTRATIONS.map((ill) => (
                    <option key={ill.key} value={ill.key}>
                      {ill.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label htmlFor="studio-a-body" className="block text-sm font-semibold text-[#1E2620]">
                  Markdown Body * (supports ## headings, &gt; pull quotes, and - bullet lists)
                </label>
                {aPreview ? (
                  <div className="rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/12 p-5 space-y-3 min-h-[200px]">
                    {parseArticleMarkdown(aBody || 'Start writing to see your preview...').map(
                      (block, idx) => {
                        if (block.type === 'heading') {
                          return (
                            <h3 key={idx} className="font-display text-xl font-semibold text-[#1E2620]">
                              {block.text}
                            </h3>
                          );
                        }
                        if (block.type === 'quote') {
                          return (
                            <blockquote
                              key={idx}
                              className="rounded-2xl bg-[#F1EAFC] text-[#4B3073] p-4 font-display italic text-lg"
                            >
                              “{block.text}”
                            </blockquote>
                          );
                        }
                        if (block.type === 'list') {
                          return (
                            <ul key={idx} className="list-disc pl-5 text-sm text-[#1E2620] space-y-1">
                              {block.items.map((it, i) => (
                                <li key={i}>{it}</li>
                              ))}
                            </ul>
                          );
                        }
                        return (
                          <p key={idx} className="text-sm leading-relaxed text-[#1E2620]">
                            {block.text}
                          </p>
                        );
                      },
                    )}
                  </div>
                ) : (
                  <textarea
                    id="studio-a-body"
                    rows={8}
                    value={aBody}
                    onChange={(e) => setABody(e.target.value)}
                    placeholder={
                      'Write your essay here...\n\n## A Section Heading\n\n> A pull quote worth lingering over.\n\n- A practical note for readers'
                    }
                    className="w-full rounded-2xl bg-[#FCF9F3] border border-[#1E2620]/15 px-4 py-3 text-sm font-mono text-[#1E2620] focus:outline-none focus:border-[#1E2620]"
                  />
                )}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="spring-btn px-6 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]"
              >
                {editingArticleId ? 'Save Post Changes' : 'Publish to Blog'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* TAB 3: MANAGE CONTENT */}
      {subTab === 'manage' && (
        <div className="space-y-6">
          <section className="zine-card rounded-[28px] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
              Events ({state.hangouts.length})
            </h2>
            <ul className="divide-y divide-[#1E2620]/8">
              {state.hangouts.map((h) => (
                <li key={h.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm sm:text-base text-[#1E2620]">
                      {h.tone === 'hold-space' ? '🪷' : '🌈'} {h.title}
                    </p>
                    <p className="text-xs text-[#5A665D]">
                      {h.dateTime} · Hosted by {h.host} {h.isCustom ? '· Created by you' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditingHangout(h)}
                      aria-label={`Edit event '${h.title}'`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FCF9F3] border border-[#1E2620]/12 text-[#1E2620] hover:bg-[#FDF3D7]"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteHangout(h.id)}
                      aria-label={`Delete event '${h.title}'`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FCE8EA] text-[#7D2E3B] hover:bg-[#f8d7db]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="zine-card rounded-[28px] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
              Blog Posts ({state.articles.length})
            </h2>
            <ul className="divide-y divide-[#1E2620]/8">
              {state.articles.map((a) => (
                <li key={a.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-sm sm:text-base text-[#1E2620]">
                      {a.tone === 'real-talk' ? '🕯️' : '✨'} {a.title}
                    </p>
                    <p className="text-xs text-[#5A665D]">
                      {a.category} · By {a.author} {a.isCustom ? '· Created by you' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditingArticle(a)}
                      aria-label={`Edit blog post '${a.title}'`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FCF9F3] border border-[#1E2620]/12 text-[#1E2620] hover:bg-[#FDF3D7]"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteArticle(a.id)}
                      aria-label={`Delete blog post '${a.title}'`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FCE8EA] text-[#7D2E3B] hover:bg-[#f8d7db]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="zine-card rounded-[28px] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#1E2620]">
              Joy Wall Notes ({state.joyNotes.length})
            </h2>
            <ul className="divide-y divide-[#1E2620]/8">
              {state.joyNotes.map((n) => (
                <li key={n.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 max-w-2xl">
                    <p className="text-sm text-[#1E2620] truncate">“{n.text}”</p>
                    <p className="text-xs text-[#5A665D]">
                      {n.mood} · {n.author} {n.isCustom ? '· Pinned by you' : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteJoyNote(n.id)}
                    aria-label={`Delete joy note by ${n.author}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FCE8EA] text-[#7D2E3B] hover:bg-[#f8d7db] shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* TAB 4: BACKUP & PORTABILITY */}
      {subTab === 'backup' && (
        <section className="zine-card rounded-[30px] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-stamp text-xs uppercase tracking-wider text-[#2D3E75]">
              <FolderArchive className="w-4 h-4" aria-hidden="true" />
              <span>100% Local-First Ownership</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E2620]">
              Backup &amp; Portability
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5A665D] leading-relaxed">
              Queer Frolic runs entirely in your browser with zero paid databases. Export everything
              to a clean <code className="font-mono-stamp">.json</code> snapshot anytime, or import
              a backup to move between devices.
            </p>
          </div>

          {backupFeedback && (
            <p
              role={backupFeedback.type === 'error' ? 'alert' : 'status'}
              className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                backupFeedback.type === 'error'
                  ? 'bg-[#FCE8EA] text-[#7D2E3B]'
                  : 'bg-[#E7F2EA] text-[#254D32]'
              }`}
            >
              {backupFeedback.message}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportJson}
              className="spring-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Export Everything (.json)</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
              aria-label="Choose backup JSON file to import"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="spring-btn inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-[#EAEFFD] text-[#2D3E75] hover:bg-[#dce4fc]"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>Import Backup (.json)</span>
            </button>
          </div>

          <div className="pt-6 border-t border-[#1E2620]/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#1E2620]">Reset to starter meadow</p>
              <p className="text-xs text-[#5A665D]">
                Restores the original 6 BLR events, 6 dual-tone blog posts, and joy wall notes.
              </p>
            </div>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                    setBackupFeedback({
                      type: 'success',
                      message: 'Restored starter Queer Frolic content.',
                    });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-[#7D2E3B] text-[#FFFDF9]"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3.5 py-2 rounded-full text-xs font-medium bg-[#FCF9F3] border border-[#1E2620]/15 text-[#1E2620]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="spring-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#FCF9F3] border border-[#1E2620]/15 text-[#7D2E3B] hover:bg-[#FCE8EA]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Starter Data</span>
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
