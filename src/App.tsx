import { useEffect, useState } from 'react';
import type {
  AppState,
  ArticleReactionsState,
  FlagThemeId,
  Hangout,
  JoyMood,
  PastelTint,
  TabId,
  ZineArticle,
} from './types/frolic';
import {
  addPotluckItem,
  createInitialAppState,
  getFlagPalette,
  removePotluckItem,
  toggleArticleReaction,
  toggleHangoutRsvp,
  toggleJoyNoteLike,
  toggleSavedFrolic,
} from './utils/frolicLogic';
import { loadAppState, saveAppState } from './utils/storage';
import { Navbar } from './components/Navbar';
import { DaisyPrismLogo } from './components/Illustrations';
import { HomeView } from './views/HomeView';
import { HangoutsView } from './views/HangoutsView';
import { ZineView } from './views/ZineView';
import { JoyWallView } from './views/JoyWallView';
import { PlaygroundView } from './views/PlaygroundView';
import { StudioView, type StudioSubTab } from './views/StudioView';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [studioInitialTab, setStudioInitialTab] = useState<StudioSubTab>('event');

  // Persist every state change to localStorage
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Apply active 6-band queer flag theme CSS variables to :root
  useEffect(() => {
    const palette = getFlagPalette(state.flagTheme);
    const root = document.documentElement;
    root.style.setProperty('--flag-1', palette.ribbonStops[0]);
    root.style.setProperty('--flag-2', palette.ribbonStops[1]);
    root.style.setProperty('--flag-3', palette.ribbonStops[2]);
    root.style.setProperty('--flag-4', palette.ribbonStops[3]);
    root.style.setProperty('--flag-5', palette.ribbonStops[4]);
    root.style.setProperty('--flag-6', palette.ribbonStops[5]);
    root.style.setProperty('--flag-wash-1', palette.washColors[0]);
    root.style.setProperty('--flag-wash-2', palette.washColors[1]);
    root.style.setProperty('--flag-wash-3', palette.washColors[2]);
    root.style.setProperty('--flag-accent', palette.accentInk);
    root.style.setProperty('--flag-accent-soft', palette.accentBg);
    root.dataset.flagTheme = palette.id;
  }, [state.flagTheme]);

  const activePalette = getFlagPalette(state.flagTheme);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    if (tab !== 'blog') {
      setSelectedArticleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveTab('blog');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenStudio = (subTab: StudioSubTab) => {
    setStudioInitialTab(subTab);
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleChangeFlagTheme = (flagTheme: FlagThemeId) => {
    setState((prev) => ({ ...prev, flagTheme }));
  };

  const handleToggleRsvp = (hangoutId: string) => {
    setState((prev) => toggleHangoutRsvp(prev, hangoutId));
  };

  const handleAddPotluck = (hangoutId: string, item: string) => {
    let validationResult: { valid: boolean; error?: string } = { valid: true };
    setState((prev) => {
      const outcome = addPotluckItem(prev, hangoutId, item);
      validationResult = outcome.result;
      return outcome.state;
    });
    return validationResult;
  };

  const handleRemovePotluck = (hangoutId: string, potluckId: string) => {
    setState((prev) => removePotluckItem(prev, hangoutId, potluckId));
  };

  const handleToggleSaveFrolic = (frolicId: string) => {
    setState((prev) => toggleSavedFrolic(prev, frolicId));
  };

  const handleToggleArticleReaction = (
    articleId: string,
    key: keyof ArticleReactionsState,
  ) => {
    setState((prev) => toggleArticleReaction(prev, articleId, key));
  };

  const handleAddJoyNote = (payload: {
    text: string;
    mood: JoyMood;
    tint: PastelTint;
    author: string;
  }) => {
    const rotations = [-1.6, 1.3, -1.1, 1.5, -0.8, 1.0];
    const rotation = rotations[state.joyNotes.length % rotations.length];
    const newNote = {
      id: `note-custom-${Date.now()}`,
      text: payload.text,
      mood: payload.mood,
      tint: payload.tint,
      author: payload.author,
      createdAt: new Date().toISOString(),
      baseLikes: 1,
      rotation,
      isCustom: true,
    };
    setState((prev) => ({
      ...prev,
      joyNotes: [newNote, ...prev.joyNotes],
    }));
  };

  const handleToggleJoyLike = (noteId: string) => {
    setState((prev) => toggleJoyNoteLike(prev, noteId));
  };

  const handleCollectAffirmation = (affirmationId: string) => {
    setState((prev) => {
      if (prev.collectedAffirmationIds.includes(affirmationId)) return prev;
      return {
        ...prev,
        collectedAffirmationIds: [affirmationId, ...prev.collectedAffirmationIds],
      };
    });
  };

  const handleSaveHangout = (hangout: Hangout, isEdit: boolean) => {
    setState((prev) => ({
      ...prev,
      hangouts: isEdit
        ? prev.hangouts.map((h) => (h.id === hangout.id ? hangout : h))
        : [hangout, ...prev.hangouts],
    }));
  };

  const handleDeleteHangout = (hangoutId: string) => {
    setState((prev) => ({
      ...prev,
      hangouts: prev.hangouts.filter((h) => h.id !== hangoutId),
      rsvpIds: prev.rsvpIds.filter((id) => id !== hangoutId),
    }));
  };

  const handleSaveArticle = (article: ZineArticle, isEdit: boolean) => {
    setState((prev) => ({
      ...prev,
      articles: isEdit
        ? prev.articles.map((a) => (a.id === article.id ? article : a))
        : [article, ...prev.articles],
    }));
  };

  const handleDeleteArticle = (articleId: string) => {
    setState((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== articleId),
    }));
    if (selectedArticleId === articleId) {
      setSelectedArticleId(null);
    }
  };

  const handleDeleteJoyNote = (noteId: string) => {
    setState((prev) => ({
      ...prev,
      joyNotes: prev.joyNotes.filter((n) => n.id !== noteId),
      likedNoteIds: prev.likedNoteIds.filter((id) => id !== noteId),
    }));
  };

  const handleImportState = (nextState: AppState) => {
    setState(nextState);
  };

  const handleResetAll = () => {
    setState(createInitialAppState());
    setSelectedArticleId(null);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FCF9F3] text-[#1E2620]">
      {/* Subtle tactile paper grain overlay */}
      <div className="fixed inset-0 paper-grain z-50" aria-hidden="true" />

      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        flagTheme={state.flagTheme}
        onChangeFlagTheme={handleChangeFlagTheme}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-16 sm:pb-24">
        {activeTab === 'home' && (
          <HomeView
            hangouts={state.hangouts}
            rsvpIds={state.rsvpIds}
            articles={state.articles}
            savedFrolicIds={state.savedFrolicIds}
            onToggleRsvp={handleToggleRsvp}
            onAddPotluck={handleAddPotluck}
            onRemovePotluck={handleRemovePotluck}
            onToggleSaveFrolic={handleToggleSaveFrolic}
            onNavigate={handleSelectTab}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {activeTab === 'events' && (
          <HangoutsView
            hangouts={state.hangouts}
            rsvpIds={state.rsvpIds}
            onToggleRsvp={handleToggleRsvp}
            onAddPotluck={handleAddPotluck}
            onRemovePotluck={handleRemovePotluck}
            onOpenHostStudio={() => handleOpenStudio('event')}
          />
        )}

        {activeTab === 'blog' && (
          <ZineView
            articles={state.articles}
            selectedArticleId={selectedArticleId}
            onSelectArticle={setSelectedArticleId}
            articleReactions={state.articleReactions}
            onToggleReaction={handleToggleArticleReaction}
            onOpenWriteStudio={() => handleOpenStudio('blog')}
          />
        )}

        {activeTab === 'joy-wall' && (
          <JoyWallView
            notes={state.joyNotes}
            likedNoteIds={state.likedNoteIds}
            onAddNote={handleAddJoyNote}
            onToggleLike={handleToggleJoyLike}
          />
        )}

        {activeTab === 'playground' && (
          <PlaygroundView
            flagTheme={state.flagTheme}
            onChangeFlagTheme={handleChangeFlagTheme}
            savedFrolicIds={state.savedFrolicIds}
            onToggleSaveFrolic={handleToggleSaveFrolic}
            collectedAffirmationIds={state.collectedAffirmationIds}
            onCollectAffirmation={handleCollectAffirmation}
          />
        )}

        {activeTab === 'studio' && (
          <StudioView
            key={studioInitialTab}
            state={state}
            initialSubTab={studioInitialTab}
            onSaveHangout={handleSaveHangout}
            onDeleteHangout={handleDeleteHangout}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onDeleteJoyNote={handleDeleteJoyNote}
            onImportState={handleImportState}
            onResetAll={handleResetAll}
            onOpenEvents={() => handleSelectTab('events')}
            onOpenArticle={handleOpenArticle}
          />
        )}
      </main>

      <footer className="mt-auto w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        {/* Subtle rainbow bar accent */}
        <div className="h-1.5 w-full rounded-full flag-ribbon-gradient opacity-85 mb-8" aria-hidden="true" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <DaisyPrismLogo className="w-8 h-8 shrink-0" />
            <div>
              <p className="font-display text-lg font-semibold text-[#1E2620]">Queer Frolic</p>
              <p className="text-xs text-[#5A665D]">
                Made with filter kaapi &amp; questionable puns in Bengaluru.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5A665D]">
            <button
              type="button"
              onClick={() => handleSelectTab('events')}
              className="hover:text-[#1E2620] transition-colors"
            >
              Events
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectTab('blog')}
              className="hover:text-[#1E2620] transition-colors"
            >
              Blog
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectTab('joy-wall')}
              className="hover:text-[#1E2620] transition-colors"
            >
              Joy Wall
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleSelectTab('playground')}
              className="hover:text-[#1E2620] transition-colors"
            >
              Playground
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleOpenStudio('backup')}
              className="hover:text-[#1E2620] transition-colors"
            >
              Backup (.json)
            </button>
            <span aria-hidden="true">·</span>
            <span className="font-mono-stamp text-[11px]">Mood: {activePalette.name}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
