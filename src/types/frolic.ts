export type TabId = 'home' | 'events' | 'blog' | 'joy-wall' | 'playground' | 'studio';

export type FlagThemeId =
  | 'sunlit-pride'
  | 'sapphic-sunset'
  | 'trans-sky'
  | 'bi-twilight'
  | 'nonbinary-meadow'
  | 'ace-aro-botanical';

export interface FlagPalette {
  id: FlagThemeId;
  name: string;
  shortName: string;
  colors: { name: string; hex: string }[];
  ribbonStops: [string, string, string, string, string, string];
  washColors: [string, string, string];
  accentBg: string;
  accentInk: string;
  history: string;
}

export type PastelTint = 'sage' | 'marigold' | 'coral' | 'sky' | 'lavender';

export type EventTone = 'frolic' | 'hold-space';

export type MetroLine = 'purple' | 'green' | 'bus';

export interface NearestMetroInfo {
  line: MetroLine;
  label: string;
}

export type HangoutVibe =
  | 'Outdoors & Picnics'
  | 'Board Games & Crafts'
  | 'Books & Poetry'
  | 'Chai & Walks'
  | 'Peer Support & Civic'
  | 'Low-Sensory / Quiet';

export type HangoutFormat =
  | 'In-Person Park'
  | 'Cozy Café'
  | 'Online + Community Room'
  | 'Online Discord/Watchparty'
  | 'Community Living Room'
  | 'Garden Studio';

export interface PotluckEntry {
  id: string;
  item: string;
  byUser?: boolean;
}

export interface Hangout {
  id: string;
  title: string;
  tone: EventTone;
  dateSticker: string;
  dateTime: string;
  host: string;
  location: string;
  format: HangoutFormat;
  nearestMetro?: NearestMetroInfo;
  rainPlan?: string;
  accessibilityNotes: string[];
  vibes: HangoutVibe[];
  description: string;
  baseAttendees: number;
  potluckItems: PotluckEntry[];
  tint: PastelTint;
  isCustom?: boolean;
  createdAt: string;
}

export type BlogTone = 'light-punny' | 'real-talk';

export type ZineCategory =
  | 'Queer Joy'
  | 'Community Care'
  | 'City Guides'
  | 'Housing & Rights'
  | 'Creative Mischief';

export type ArticleIllustrationKey =
  | 'meadow-sun'
  | 'quiet-teacup'
  | 'paper-kites'
  | 'notebook-botanical'
  | 'rainy-window'
  | 'candle-hearth';

export interface ZineArticle {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  tone: BlogTone;
  category: ZineCategory;
  readTime: string;
  publishedDate: string;
  pullQuote: string;
  bodyMarkdown: string;
  tint: PastelTint;
  illustration: ArticleIllustrationKey;
  baseLoved: number;
  baseLocalOrResonant: number;
  baseNeededToday: number;
  isCustom?: boolean;
}

export type JoyMood = 'Small Wins' | 'Euphoria Moments' | 'Missed Connections' | 'Gratitude';

export interface JoyNote {
  id: string;
  text: string;
  mood: JoyMood;
  tint: PastelTint;
  author: string;
  createdAt: string;
  baseLikes: number;
  rotation: number;
  isCustom?: boolean;
}

export type FrolicVibe =
  | 'Solo Reset'
  | 'Two-Person Date'
  | 'Group Picnic'
  | 'Rainy Day Indoors'
  | 'Zero-Rupee Adventure';

export type FrolicEnergy = 'Potato' | 'Breezy' | 'Chaotic Good';

export type FrolicBudget = 'Free' | 'Under ₹500' | 'Treat Yourself';

export interface FrolicIdea {
  id: string;
  title: string;
  prompt: string;
  vibe: FrolicVibe;
  energy: FrolicEnergy;
  budget: FrolicBudget;
  duration: string;
  tint: PastelTint;
}

export interface Affirmation {
  id: string;
  text: string;
  stickerTag: string;
  tint: PastelTint;
}

export interface ArticleReactionsState {
  loved: boolean;
  localOrResonant: boolean;
  needed: boolean;
  saved: boolean;
}

export interface AppState {
  version: number;
  flagTheme: FlagThemeId;
  hangouts: Hangout[];
  rsvpIds: string[];
  articles: ZineArticle[];
  articleReactions: Record<string, ArticleReactionsState>;
  joyNotes: JoyNote[];
  likedNoteIds: string[];
  savedFrolicIds: string[];
  collectedAffirmationIds: string[];
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}
