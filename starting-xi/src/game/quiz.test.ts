import { describe, expect, it } from 'vitest';
import { getPlayer, manchesterUnited as team } from '../data/teams';
import { editDistance, matchesPlayer, normalizeName } from './matching';
import { createRound, reduceRound, scoreRound } from './quiz';
import type { Round } from './quiz';

const player = (id: string) => team.players.find((item) => item.id === id)!;

function answer(state: Round, slotId: string, value: string): Round {
  return reduceRound(team, reduceRound(team, state, { type: 'select', slotId }), {
    type: 'guess',
    value,
  });
}

describe('fair name matching', () => {
  it('should ignore accents, case, punctuation and spacing', () => {
    expect(normalizeName('  ŠEŠKO! ')).toBe('sesko');
    expect(matchesPlayer('BENJAMIN SESKO', player('sesko'), team.players)).toBe(true);
    expect(matchesPlayer('de-ligt', player('de-ligt'), team.players)).toBe(true);
    expect(matchesPlayer('Lisandro Martinez', player('martinez'), team.players)).toBe(true);
  });
  it('should accept a missing letter or a transposition, with a bounded allowance', () => {
    expect(matchesPlayer('Fernades', player('fernandes'), team.players)).toBe(true);
    expect(matchesPlayer('Fernadnes', player('fernandes'), team.players)).toBe(true);
    expect(matchesPlayer('Baleab', player('baleba'), team.players)).toBe(true);
    expect(matchesPlayer('Fexnaxdes', player('fernandes'), team.players)).toBe(true);
    expect(matchesPlayer('Fexnaxdxx', player('fernandes'), team.players)).toBe(false);
    expect(editDistance('ab', 'ba')).toBe(1);
  });
  it('should reject short fragments, first names, unrelated players and errors in short names', () => {
    for (const guess of ['', '!!!', 'Fern', 'Bruno', 'Ronaldo'])
      expect(matchesPlayer(guess, player('fernandes'), team.players)).toBe(false);
    expect(matchesPlayer('Sha', player('shaw'), team.players)).toBe(false);
    expect(matchesPlayer('Shwa', player('shaw'), team.players)).toBe(false);
    expect(matchesPlayer('Shaw', player('shaw'), team.players)).toBe(true);
    expect(matchesPlayer('Cunha', player('baleba'), team.players)).toBe(false);
  });
});

describe('round rules', () => {
  it('should score only the selected position and lock an incorrect answer', () => {
    const missed = answer(createRound(), 'lb', 'Dalot');
    expect(missed.answers.lb).toBe('missed');
    expect(missed.mistakes).toBe(1);
    expect(scoreRound(missed)).toBe(0);
    expect(reduceRound(team, missed, { type: 'guess', value: 'Shaw' })).toBe(missed);
    expect(reduceRound(team, missed, { type: 'guess', value: 'Dalot' })).toBe(missed);
  });
  it('should ignore blank submissions and guesses without a selected position', () => {
    const initial = createRound();
    expect(reduceRound(team, initial, { type: 'guess', value: 'Sesko' })).toBe(initial);
    const selected = reduceRound(team, initial, { type: 'select', slotId: 'st' });
    expect(reduceRound(team, selected, { type: 'guess', value: '   !!! ' })).toBe(selected);
    expect(reduceRound(team, initial, { type: 'select', slotId: 'unknown' })).toBe(initial);
  });
  it('should end on the third mistake and preserve unattempted positions', () => {
    let round = answer(createRound(), 'st', 'Sesko');
    for (const id of ['lb', 'lcb', 'rcb']) round = answer(round, id, 'wrong');
    expect(round.ended).toBe(true);
    expect(round.endReason).toBe('mistakes');
    expect(round.mistakes).toBe(3);
    expect(Object.keys(round.answers)).toHaveLength(4);
    expect(scoreRound(round)).toBe(1);
    expect(answer(round, 'cam', 'Fernandes').answers.cam).toBeUndefined();
  });
  it('should finish when all positions are resolved, including missed positions', () => {
    let round = createRound();
    for (const [index, slot] of team.lineup.entries()) {
      round = answer(round, slot.id, index === 2 ? 'wrong' : getPlayer(team, slot).name);
    }
    expect(round.ended).toBe(true);
    expect(round.endReason).toBe('completed');
    expect(scoreRound(round)).toBe(10);
    expect(round.mistakes).toBe(1);
  });
  it('should allow a perfect round and restart all state', () => {
    let round = createRound();
    for (const slot of team.lineup)
      round = answer(round, slot.id, getPlayer(team, slot).aliases[0]);
    expect(scoreRound(round)).toBe(11);
    expect(round.ended).toBe(true);
    expect(round.mistakes).toBe(0);
    expect(reduceRound(team, round, { type: 'restart' })).toEqual(createRound());
  });
});

describe('reviewed lineup integrity', () => {
  it('should have eleven distinct players, shirt numbers and in-bounds positions', () => {
    expect(team.lineup).toHaveLength(11);
    expect(new Set(team.lineup.map((slot) => slot.playerId)).size).toBe(11);
    expect(new Set(team.lineup.map((slot) => slot.number)).size).toBe(11);
    expect(new Set(team.lineup.map((slot) => slot.id)).size).toBe(11);
    for (const slot of team.lineup) {
      expect(getPlayer(team, slot).nationality.length).toBeGreaterThan(0);
      expect(slot.x).toBeGreaterThan(0);
      expect(slot.x).toBeLessThan(100);
      expect(slot.y).toBeGreaterThan(0);
      expect(slot.y).toBeLessThan(100);
    }
  });
});
