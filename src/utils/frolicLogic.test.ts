import test from 'node:test';
import assert from 'node:assert/strict';
import { FROLIC_IDEAS } from '../data/seedData';
import {
  addPotluckItem,
  createInitialAppState,
  filterArticles,
  filterFrolicIdeas,
  filterHangouts,
  filterJoyNotes,
  formatArticleAsMarkdown,
  getAttendeeCount,
  parseAndValidateBackup,
  parseArticleMarkdown,
  pickNextFrolic,
  removePotluckItem,
  serializeBackup,
  toggleArticleReaction,
  toggleHangoutRsvp,
  toggleSavedFrolic,
  validateJoyNote,
} from './frolicLogic';

test('starter data includes 6 dual-tone events and 6 dual-tone blog posts', () => {
  const state = createInitialAppState();
  assert.equal(state.hangouts.length, 6);
  assert.equal(state.hangouts.filter((h) => h.tone === 'frolic').length, 3);
  assert.equal(state.hangouts.filter((h) => h.tone === 'hold-space').length, 3);

  assert.equal(state.articles.length, 6);
  assert.equal(state.articles.filter((a) => a.tone === 'light-punny').length, 3);
  assert.equal(state.articles.filter((a) => a.tone === 'real-talk').length, 3);
});

test('event filtering matches tone pills, vibe pills, and BLR metro/search text', () => {
  const state = createInitialAppState();
  const holdSpace = filterHangouts(state.hangouts, '', 'All', 'hold-space');
  assert.equal(holdSpace.length, 3);
  assert.ok(holdSpace.every((h) => h.tone === 'hold-space'));

  const jayanagarMetro = filterHangouts(state.hangouts, 'Jayanagar Metro', 'All', 'All');
  assert.equal(jayanagarMetro.length, 1);
  assert.match(jayanagarMetro[0].title, /Unpacking Burnout/);

  const booksOnly = filterHangouts(state.hangouts, '', 'Books & Poetry', 'frolic');
  assert.equal(booksOnly.length, 1);
  assert.match(booksOnly[0].title, /Bi the Book/);
});

test('RSVP toggle updates attendee count and potluck validation works', () => {
  let state = createInitialAppState();
  const target = state.hangouts[0];
  assert.equal(getAttendeeCount(target, state.rsvpIds), target.baseAttendees);

  state = toggleHangoutRsvp(state, target.id);
  assert.equal(getAttendeeCount(target, state.rsvpIds), target.baseAttendees + 1);

  const emptyPotluck = addPotluckItem(state, target.id, '   ');
  assert.equal(emptyPotluck.result.valid, false);

  const added = addPotluckItem(state, target.id, 'Homemade brownies');
  assert.equal(added.result.valid, true);
  state = added.state;
  const updatedHangout = state.hangouts.find((h) => h.id === target.id)!;
  const brownieEntry = updatedHangout.potluckItems.find((p) => p.item === 'Homemade brownies');
  assert.ok(brownieEntry);

  state = removePotluckItem(state, target.id, brownieEntry.id);
  const afterRemove = state.hangouts.find((h) => h.id === target.id)!;
  assert.equal(
    afterRemove.potluckItems.some((p) => p.item === 'Homemade brownies'),
    false,
  );
});

test('blog filtering supports Light & Punny vs Real Talk tones and markdown export', () => {
  const state = createInitialAppState();
  const realTalk = filterArticles(state.articles, 'All', 'real-talk');
  assert.equal(realTalk.length, 3);
  assert.ok(realTalk.every((a) => a.tone === 'real-talk'));

  const lightPunny = filterArticles(state.articles, 'City Guides', 'light-punny');
  assert.equal(lightPunny.length, 1);
  assert.match(lightPunny[0].title, /Filter Kaapi/);

  const blocks = parseArticleMarkdown(realTalk[0].bodyMarkdown);
  assert.ok(blocks.some((b) => b.type === 'heading'));
  assert.ok(blocks.some((b) => b.type === 'quote'));
  assert.ok(blocks.some((b) => b.type === 'list'));

  const exported = formatArticleAsMarkdown(realTalk[0]);
  assert.match(exported, /\*\*Tone:\*\* Real Talk/);
  assert.match(exported, /Bengaluru/);

  const reacted = toggleArticleReaction(state, realTalk[0].id, 'loved');
  assert.equal(reacted.articleReactions[realTalk[0].id].loved, true);
});

test('frolic idea deck filters across vibe, energy, and budget and avoids repeats', () => {
  assert.ok(FROLIC_IDEAS.length >= 20);
  const freeSolo = filterFrolicIdeas(FROLIC_IDEAS, {
    vibe: 'Solo Reset',
    budget: 'Free',
  });
  assert.ok(freeSolo.length >= 2);

  const first = freeSolo[0];
  const next = pickNextFrolic(freeSolo, first.id, () => 0);
  assert.ok(next);
  assert.notEqual(next.id, first.id);

  let state = createInitialAppState();
  state = toggleSavedFrolic(state, first.id);
  assert.deepEqual(state.savedFrolicIds, [first.id]);
});

test('joy wall validates notes and backup round-trips cleanly', () => {
  assert.equal(validateJoyNote('   ').valid, false);
  assert.equal(validateJoyNote('a'.repeat(281)).valid, false);
  assert.equal(validateJoyNote('A warm kaapi moment!').valid, true);

  let state = createInitialAppState();
  state.flagTheme = 'trans-sky';
  state = toggleHangoutRsvp(state, state.hangouts[0].id);

  const serialized = serializeBackup(state);
  const restored = parseAndValidateBackup(serialized);
  assert.equal(restored.ok, true);
  if (restored.ok) {
    assert.equal(restored.state.flagTheme, 'trans-sky');
    assert.deepEqual(restored.state.rsvpIds, [state.hangouts[0].id]);
  }
  assert.equal(parseAndValidateBackup('{not json').ok, false);
  assert.ok(filterJoyNotes(state.joyNotes, 'Small Wins').length >= 1);
});
