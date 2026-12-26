import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matches, rankPicks, slug } from '../counters.js';
import { HEROES } from '../heroes.js';

const names = HEROES.map((hero) => hero.name);

test('every hero appears once, with a unique link name', () => {
  assert.equal(new Set(names.map(slug)).size, HEROES.length);
});

test('every hero has a real role and at least two real counters', () => {
  for (const { name, role, counteredBy } of HEROES) {
    assert.ok(['Tank', 'Damage', 'Support'].includes(role), name);
    assert.ok(counteredBy.length >= 2, name);
    assert.equal(new Set(counteredBy).size, counteredBy.length, `${name} has a repeated counter`);
    assert.ok(!counteredBy.includes(name), `${name} counters themselves`);
    for (const counter of counteredBy) assert.ok(names.includes(counter), `${name}: unknown hero ${counter}`);
  }
});

const sample = [
  { name: 'A', role: 'Tank', counteredBy: ['B', 'C', 'E'] },
  { name: 'B', role: 'Damage', counteredBy: ['D'] },
  { name: 'C', role: 'Support', counteredBy: ['B'] },
  { name: 'D', role: 'Damage', counteredBy: ['A'] },
  { name: 'E', role: 'Tank', counteredBy: ['A'] },
];

test('ranks by enemies countered minus enemies that counter back', () => {
  const picks = rankPicks(sample, ['A', 'B']);
  assert.deepEqual(picks.map((pick) => [pick.hero.name, pick.score]), [['B', 1], ['C', 0], ['D', 0]]);
  assert.deepEqual(picks[1].weakAgainst, ['B']);
});

test('heroes listed as countering each other count as even', () => {
  assert.ok(!rankPicks(sample, ['A']).some((pick) => pick.hero.name === 'E'));
});

test('filters by role and copes with no enemies', () => {
  assert.deepEqual(rankPicks(sample, ['A', 'B'], 'Support').map((pick) => pick.hero.name), ['C']);
  assert.deepEqual(rankPicks(sample, []), []);
});

test('search ignores accents, punctuation and old names', () => {
  const find = (text) => HEROES.filter((hero) => matches(hero, text)).map((hero) => hero.name);
  assert.deepEqual(find('lucio'), ['Lúcio']);
  assert.deepEqual(find('dva'), ['D.Va']);
  assert.deepEqual(find('soldier 76'), ['Soldier: 76']);
  assert.deepEqual(find('mccree'), ['Cassidy']);
});
