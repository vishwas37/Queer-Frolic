import {
  FLAG_PALETTES,
  FROLIC_IDEAS,
  GACHAPON_AFFIRMATIONS,
  STARTER_ARTICLES,
  STARTER_HANGOUTS,
  STARTER_JOY_NOTES,
} from '../data/seedData';
import type {
  Affirmation,
  AppState,
  ArticleReactionsState,
  BlogTone,
  EventTone,
  FlagPalette,
  FlagThemeId,
  FrolicBudget,
  FrolicEnergy,
  FrolicIdea,
  FrolicVibe,
  Hangout,
  HangoutVibe,
  JoyMood,
  JoyNote,
  ValidationResult,
  ZineArticle,
  ZineCategory,
} from '../types/frolic';

export const APP_STATE_VERSION = 2;

export function createInitialAppState(): AppState {
  return {
    version: APP_STATE_VERSION,
    flagTheme: 'sunlit-pride',
    hangouts: STARTER_HANGOUTS.map((h) => ({
      ...h,
      nearestMetro: h.nearestMetro ? { ...h.nearestMetro } : undefined,
      accessibilityNotes: [...h.accessibilityNotes],
      vibes: [...h.vibes],
      potluckItems: h.potluckItems.map((p) => ({ ...p })),
    })),
    rsvpIds: [],
    articles: STARTER_ARTICLES.map((a) => ({ ...a })),
    articleReactions: {},
    joyNotes: STARTER_JOY_NOTES.map((n) => ({ ...n })),
    likedNoteIds: [],
    savedFrolicIds: [],
    collectedAffirmationIds: [],
  };
}

export function getFlagPalette(themeId: FlagThemeId): FlagPalette {
  return FLAG_PALETTES.find((p) => p.id === themeId) ?? FLAG_PALETTES[0];
}

export function filterHangouts(
  hangouts: Hangout[],
  searchQuery: string,
  activeVibe: HangoutVibe | 'All',
  activeTone: EventTone | 'All' = 'All',
): Hangout[] {
  const normalized = searchQuery.trim().toLowerCase();
  return hangouts.filter((hangout) => {
    const matchesTone = activeTone === 'All' || hangout.tone === activeTone;
    if (!matchesTone) return false;
    const matchesVibe = activeVibe === 'All' || hangout.vibes.includes(activeVibe);
    if (!matchesVibe) return false;
    if (!normalized) return true;
    const haystack = [
      hangout.title,
      hangout.host,
      hangout.location,
      hangout.format,
      hangout.description,
      hangout.nearestMetro?.label ?? '',
      hangout.rainPlan ?? '',
      ...hangout.vibes,
      ...hangout.accessibilityNotes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getAttendeeCount(hangout: Hangout, rsvpIds: string[]): number {
  return hangout.baseAttendees + (rsvpIds.includes(hangout.id) ? 1 : 0);
}

export function toggleHangoutRsvp(state: AppState, hangoutId: string): AppState {
  const exists = state.rsvpIds.includes(hangoutId);
  return {
    ...state,
    rsvpIds: exists
      ? state.rsvpIds.filter((id) => id !== hangoutId)
      : [...state.rsvpIds, hangoutId],
  };
}

export function addPotluckItem(
  state: AppState,
  hangoutId: string,
  rawItem: string,
): { state: AppState; result: ValidationResult } {
  const cleaned = rawItem.trim();
  if (!cleaned) {
    return { state, result: { valid: false, error: 'Write what you would like to bring first.' } };
  }
  if (cleaned.length > 60) {
    return {
      state,
      result: { valid: false, error: 'Keep contribution items under 60 characters.' },
    };
  }
  const nextHangouts = state.hangouts.map((h) => {
    if (h.id !== hangoutId) return h;
    return {
      ...h,
      potluckItems: [
        ...h.potluckItems,
        {
          id: `pot-user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          item: cleaned,
          byUser: true,
        },
      ],
    };
  });
  return { state: { ...state, hangouts: nextHangouts }, result: { valid: true } };
}

export function removePotluckItem(state: AppState, hangoutId: string, potluckId: string): AppState {
  return {
    ...state,
    hangouts: state.hangouts.map((h) => {
      if (h.id !== hangoutId) return h;
      return {
        ...h,
        potluckItems: h.potluckItems.filter((p) => p.id !== potluckId),
      };
    }),
  };
}

export function filterFrolicIdeas(
  ideas: FrolicIdea[],
  filters: {
    vibe?: FrolicVibe | 'All';
    energy?: FrolicEnergy | 'Any';
    budget?: FrolicBudget | 'Any';
  },
): FrolicIdea[] {
  return ideas.filter((idea) => {
    if (filters.vibe && filters.vibe !== 'All' && idea.vibe !== filters.vibe) return false;
    if (filters.energy && filters.energy !== 'Any' && idea.energy !== filters.energy) return false;
    if (filters.budget && filters.budget !== 'Any' && idea.budget !== filters.budget) return false;
    return true;
  });
}

export function pickNextFrolic(
  candidates: FrolicIdea[],
  currentId: string | null,
  rng: () => number = Math.random,
): FrolicIdea | null {
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];
  const pool = currentId ? candidates.filter((c) => c.id !== currentId) : candidates;
  const effectivePool = pool.length > 0 ? pool : candidates;
  const idx = Math.floor(rng() * effectivePool.length) % effectivePool.length;
  return effectivePool[idx];
}

export function pickNextAffirmation(
  affirmations: Affirmation[],
  currentId: string | null,
  rng: () => number = Math.random,
): Affirmation {
  const pool =
    affirmations.length > 1 && currentId
      ? affirmations.filter((a) => a.id !== currentId)
      : affirmations;
  const idx = Math.floor(rng() * pool.length) % pool.length;
  return pool[idx] ?? GACHAPON_AFFIRMATIONS[0];
}

export function toggleSavedFrolic(state: AppState, frolicId: string): AppState {
  const exists = state.savedFrolicIds.includes(frolicId);
  return {
    ...state,
    savedFrolicIds: exists
      ? state.savedFrolicIds.filter((id) => id !== frolicId)
      : [frolicId, ...state.savedFrolicIds],
  };
}

export function filterArticles(
  articles: ZineArticle[],
  category: ZineCategory | 'All',
  tone: BlogTone | 'All' = 'All',
): ZineArticle[] {
  return articles.filter((article) => {
    const matchesTone = tone === 'All' || article.tone === tone;
    const matchesCat = category === 'All' || article.category === category;
    return matchesTone && matchesCat;
  });
}

export function toggleArticleReaction(
  state: AppState,
  articleId: string,
  reactionKey: keyof ArticleReactionsState,
): AppState {
  const current: ArticleReactionsState = state.articleReactions[articleId] ?? {
    loved: false,
    localOrResonant: false,
    needed: false,
    saved: false,
  };
  return {
    ...state,
    articleReactions: {
      ...state.articleReactions,
      [articleId]: {
        ...current,
        [reactionKey]: !current[reactionKey],
      },
    },
  };
}

export type MarkdownBlock =
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'paragraph'; text: string };

export function parseArticleMarkdown(markdown: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const rawChunks = markdown
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  for (const chunk of rawChunks) {
    if (chunk.startsWith('## ')) {
      blocks.push({ type: 'heading', text: chunk.replace(/^##\s+/, '').trim() });
    } else if (chunk.startsWith('> ')) {
      blocks.push({
        type: 'quote',
        text: chunk
          .split('\n')
          .map((line) => line.replace(/^>\s?/, '').trim())
          .join(' '),
      });
    } else if (chunk.split('\n').every((line) => line.trim().startsWith('- '))) {
      blocks.push({
        type: 'list',
        items: chunk
          .split('\n')
          .map((line) => line.trim().replace(/^-\s+/, '').trim())
          .filter(Boolean),
      });
    } else {
      blocks.push({ type: 'paragraph', text: chunk.replace(/\n+/g, ' ').trim() });
    }
  }
  return blocks;
}

export function formatArticleAsMarkdown(article: ZineArticle): string {
  const toneLabel = article.tone === 'real-talk' ? 'Real Talk' : 'Light & Punny';
  return [
    `# ${article.title}`,
    '',
    `> ${article.subtitle}`,
    '',
    `**By:** ${article.author} · **Tone:** ${toneLabel} · **Category:** ${article.category} · **Published:** ${article.publishedDate} · **Read time:** ${article.readTime}`,
    '',
    '---',
    '',
    article.bodyMarkdown.trim(),
    '',
    '---',
    '_Downloaded from Queer Frolic — Made with filter kaapi & questionable puns in Bengaluru._',
  ].join('\n');
}

export function validateJoyNote(text: string): ValidationResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return { valid: false, error: 'Write a short note before pinning it to the wall.' };
  }
  if (trimmed.length > 280) {
    return {
      valid: false,
      error: `Notes can be up to 280 characters (currently ${trimmed.length}).`,
    };
  }
  return { valid: true };
}

export function filterJoyNotes(notes: JoyNote[], mood: JoyMood | 'All'): JoyNote[] {
  if (mood === 'All') return notes;
  return notes.filter((note) => note.mood === mood);
}

export function toggleJoyNoteLike(state: AppState, noteId: string): AppState {
  const liked = state.likedNoteIds.includes(noteId);
  return {
    ...state,
    likedNoteIds: liked
      ? state.likedNoteIds.filter((id) => id !== noteId)
      : [...state.likedNoteIds, noteId],
  };
}

export function serializeBackup(state: AppState): string {
  return JSON.stringify(
    {
      app: 'Queer Frolic',
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2,
  );
}

export function parseAndValidateBackup(
  rawJson: string,
): { ok: true; state: AppState } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'That file does not contain valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Backup file structure is invalid.' };
  }

  const candidate =
    'state' in parsed && parsed.state && typeof parsed.state === 'object'
      ? (parsed as { state: Record<string, unknown> }).state
      : (parsed as Record<string, unknown>);

  if (
    !Array.isArray(candidate.hangouts) ||
    !Array.isArray(candidate.articles) ||
    !Array.isArray(candidate.joyNotes)
  ) {
    return {
      ok: false,
      error: 'Backup is missing events, blog posts, or joy wall notes.',
    };
  }

  const validFlagIds = new Set(FLAG_PALETTES.map((p) => p.id));
  const flagTheme: FlagThemeId =
    typeof candidate.flagTheme === 'string' && validFlagIds.has(candidate.flagTheme as FlagThemeId)
      ? (candidate.flagTheme as FlagThemeId)
      : 'sunlit-pride';

  const validFrolicIds = new Set(FROLIC_IDEAS.map((f) => f.id));
  const savedFrolicIds = Array.isArray(candidate.savedFrolicIds)
    ? candidate.savedFrolicIds.filter(
        (id): id is string => typeof id === 'string' && validFrolicIds.has(id),
      )
    : [];

  // Normalize v1 backups gracefully
  const normalizedHangouts: Hangout[] = (candidate.hangouts as Partial<Hangout>[]).map((h, i) => ({
    id: h.id ?? `event-imported-${i}`,
    title: h.title ?? 'Untitled Event',
    tone: h.tone === 'hold-space' ? 'hold-space' : 'frolic',
    dateSticker: h.dateSticker ?? 'SOON',
    dateTime: h.dateTime ?? 'TBD',
    host: h.host ?? 'Community Host',
    location: h.location ?? 'Bengaluru',
    format: h.format ?? 'In-Person Park',
    nearestMetro: h.nearestMetro,
    rainPlan: h.rainPlan,
    accessibilityNotes: Array.isArray(h.accessibilityNotes) ? h.accessibilityNotes : [],
    vibes: Array.isArray(h.vibes) ? h.vibes : ['Outdoors & Picnics'],
    description: h.description ?? '',
    baseAttendees: typeof h.baseAttendees === 'number' ? h.baseAttendees : 1,
    potluckItems: Array.isArray(h.potluckItems) ? h.potluckItems : [],
    tint: h.tint ?? 'sage',
    isCustom: h.isCustom,
    createdAt: h.createdAt ?? new Date().toISOString(),
  }));

  const normalizedArticles: ZineArticle[] = (
    candidate.articles as (Partial<ZineArticle> & {
      baseWarmHearts?: number;
      baseNeededThis?: number;
    })[]
  ).map((a, i) => ({
    id: a.id ?? `blog-imported-${i}`,
    title: a.title ?? 'Untitled Post',
    subtitle: a.subtitle ?? '',
    author: a.author ?? 'Contributor',
    tone: a.tone === 'real-talk' ? 'real-talk' : 'light-punny',
    category: a.category ?? 'Queer Joy',
    readTime: a.readTime ?? '4 min read',
    publishedDate: a.publishedDate ?? 'December 2026',
    pullQuote: a.pullQuote ?? a.subtitle ?? '',
    bodyMarkdown: a.bodyMarkdown ?? '',
    tint: a.tint ?? 'coral',
    illustration: a.illustration ?? 'meadow-sun',
    baseLoved: typeof a.baseLoved === 'number' ? a.baseLoved : (a.baseWarmHearts ?? 10),
    baseLocalOrResonant: typeof a.baseLocalOrResonant === 'number' ? a.baseLocalOrResonant : 8,
    baseNeededToday: typeof a.baseNeededToday === 'number' ? a.baseNeededToday : (a.baseNeededThis ?? 6),
    isCustom: a.isCustom,
  }));

  const rawReactions =
    candidate.articleReactions && typeof candidate.articleReactions === 'object'
      ? (candidate.articleReactions as Record<string, Record<string, boolean>>)
      : {};
  const normalizedReactions: Record<string, ArticleReactionsState> = {};
  for (const [id, val] of Object.entries(rawReactions)) {
    if (val && typeof val === 'object') {
      normalizedReactions[id] = {
        loved: Boolean(val.loved ?? val.warmed),
        localOrResonant: Boolean(val.localOrResonant),
        needed: Boolean(val.needed),
        saved: Boolean(val.saved),
      };
    }
  }

  const nextState: AppState = {
    version: APP_STATE_VERSION,
    flagTheme,
    hangouts: normalizedHangouts,
    rsvpIds: Array.isArray(candidate.rsvpIds)
      ? candidate.rsvpIds.filter((id): id is string => typeof id === 'string')
      : [],
    articles: normalizedArticles,
    articleReactions: normalizedReactions,
    joyNotes: candidate.joyNotes as JoyNote[],
    likedNoteIds: Array.isArray(candidate.likedNoteIds)
      ? candidate.likedNoteIds.filter((id): id is string => typeof id === 'string')
      : [],
    savedFrolicIds,
    collectedAffirmationIds: Array.isArray(candidate.collectedAffirmationIds)
      ? candidate.collectedAffirmationIds.filter((id): id is string => typeof id === 'string')
      : [],
  };

  return { ok: true, state: nextState };
}
