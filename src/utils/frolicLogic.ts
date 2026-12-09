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

export const APP_STATE_VERSION = 1;

export function createInitialAppState(): AppState {
  return {
    version: APP_STATE_VERSION,
    flagTheme: 'sunlit-pride',
    hangouts: STARTER_HANGOUTS.map((h) => ({
      ...h,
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
): Hangout[] {
  const normalized = searchQuery.trim().toLowerCase();
  return hangouts.filter((hangout) => {
    const matchesVibe = activeVibe === 'All' || hangout.vibes.includes(activeVibe);
    if (!matchesVibe) return false;
    if (!normalized) return true;
    const haystack = [
      hangout.title,
      hangout.host,
      hangout.location,
      hangout.format,
      hangout.description,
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
      result: { valid: false, error: 'Keep potluck items under 60 characters.' },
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
): ZineArticle[] {
  if (category === 'All') return articles;
  return articles.filter((a) => a.category === category);
}

export function toggleArticleReaction(
  state: AppState,
  articleId: string,
  reactionKey: 'warmed' | 'needed' | 'saved',
): AppState {
  const current = state.articleReactions[articleId] ?? {
    warmed: false,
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
  return [
    `# ${article.title}`,
    '',
    `> ${article.subtitle}`,
    '',
    `**By:** ${article.author} · **Category:** ${article.category} · **Published:** ${article.publishedDate} · **Read time:** ${article.readTime}`,
    '',
    '---',
    '',
    article.bodyMarkdown.trim(),
    '',
    '---',
    '_Downloaded from Queer Frolic — A sunlit corner of the internet for queer joy, slow hangouts, and creative mischief._',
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
      error: 'Backup is missing hangouts, articles, or joy wall notes.',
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

  const nextState: AppState = {
    version: APP_STATE_VERSION,
    flagTheme,
    hangouts: candidate.hangouts as Hangout[],
    rsvpIds: Array.isArray(candidate.rsvpIds)
      ? candidate.rsvpIds.filter((id): id is string => typeof id === 'string')
      : [],
    articles: candidate.articles as ZineArticle[],
    articleReactions:
      candidate.articleReactions && typeof candidate.articleReactions === 'object'
        ? (candidate.articleReactions as AppState['articleReactions'])
        : {},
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
