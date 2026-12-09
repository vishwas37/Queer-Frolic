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

test('hangout filtering matches search text and vibe pills', () => {
  const state = createInitialAppState();
  const booksOnly = filterHangouts(state.hangouts, '', 'Books & Poetry');
  assert.equal(booksOnly.length, 1);
  assert.match(booksOnly[0].title, /Silent Queer Book Club/);

  const taraSearch = filterHangouts(state.hangouts, 'tara', 'All');
  assert.equal(taraSearch.length, 1);
  assert.equal(taraSearch[0].host, 'Tara');

  const noMatch = filterHangouts(state.hangouts, 'tara', 'Books & Poetry');
  assert.equal(noMatch.length, 0);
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

test('frolic idea deck filters across vibe, energy, and budget and avoids repeats', () => {
  assert.ok(FROLIC_IDEAS.length >= 20, 'Should ship with 20+ curated frolic ideas');

  const freeSolo = filterFrolicIdeas(FROLIC_IDEAS, {
    vibe: 'Solo Reset',
    budget: 'Free',
  });
  assert.ok(freeSolo.length >= 2);
  assert.ok(freeSolo.every((i) => i.vibe === 'Solo Reset' && i.budget === 'Free'));

  const first = freeSolo[0];
  const next = pickNextFrolic(freeSolo, first.id, () => 0);
  assert.ok(next);
  assert.notEqual(next.id, first.id);

  let state = createInitialAppState();
  state = toggleSavedFrolic(state, first.id);
  assert.deepEqual(state.savedFrolicIds, [first.id]);
  state = toggleSavedFrolic(state, first.id);
  assert.deepEqual(state.savedFrolicIds, []);
});

test('zine markdown parser handles headings, pull quotes, lists, and .md export', () => {
  const state = createInitialAppState();
  const joyArticles = filterArticles(state.articles, 'Queer Joy');
  assert.equal(joyArticles.length, 1);

  const blocks = parseArticleMarkdown(joyArticles[0].bodyMarkdown);
  assert.ok(blocks.some((b) => b.type === 'heading'));
  assert.ok(blocks.some((b) => b.type === 'quote'));
  assert.ok(blocks.some((b) => b.type === 'list'));
  assert.ok(blocks.some((b) => b.type === 'paragraph'));

  const exported = formatArticleAsMarkdown(joyArticles[0]);
  assert.match(exported, /^# In Defense of Unstructured Queer Joy/);
  assert.match(exported, /Downloaded from Queer Frolic/);

  const reacted = toggleArticleReaction(state, joyArticles[0].id, 'warmed');
  assert.equal(reacted.articleReactions[joyArticles[0].id].warmed, true);
});

test('joy wall validates empty and overly long notes and filters by mood', () => {
  assert.equal(validateJoyNote('   ').valid, false);
  assert.equal(validateJoyNote('a'.repeat(281)).valid, false);
  assert.equal(validateJoyNote('A warm chai moment in the park!').valid, true);

  const state = createInitialAppState();
  const wins = filterJoyNotes(state.joyNotes, 'Small Wins');
  assert.ok(wins.length >= 1);
  assert.ok(wins.every((n) => n.mood === 'Small Wins'));
});

test('backup export and import round-trip preserves state and rejects invalid JSON', () => {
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

  const badJson = parseAndValidateBackup('{not valid json');
  assert.equal(badJson.ok, false);

  const missingFields = parseAndValidateBackup(JSON.stringify({ hello: 'world' }));
  assert.equal(missingFields.ok, false);
});
