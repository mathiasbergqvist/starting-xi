import { describe, expect, it } from 'vitest';
import { getPlayer, manchesterUnited as team, toPublicTeam } from '../data/teams';
import { editDistance, matchesAcceptedName, matchesPlayer, normalizeName } from './matching';
import { createRound, reduceRound, scoreRound } from './quiz';
import type { Round } from './quiz';

const targetIds = [...team.lineup.map((slot) => slot.id), 'manager', 'stadium'];
const player = (id: string) => team.players.find((item) => item.id === id)!;

function answer(state: Round, targetId: string, correct: boolean, answerName: string): Round {
  const selected = reduceRound(state, { type: 'select', targetId }, targetIds);
  return reduceRound(
    selected,
    { type: 'resolve', roundId: selected.roundId, targetId, correct, answerName },
    targetIds,
  );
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

  it('should reject short fragments, unrelated players and errors in short names', () => {
    for (const guess of ['', '!!!', 'Fern', 'Bruno', 'Ronaldo'])
      expect(matchesPlayer(guess, player('fernandes'), team.players)).toBe(false);
    expect(matchesPlayer('Sha', player('shaw'), team.players)).toBe(false);
    expect(matchesPlayer('Shwa', player('shaw'), team.players)).toBe(false);
    expect(matchesPlayer('Shaw', player('shaw'), team.players)).toBe(true);
    expect(matchesPlayer('Cunha', player('baleba'), team.players)).toBe(false);
  });

  it('should accept the manager and stadium records using their aliases', () => {
    expect(
      matchesAcceptedName('pochettino', {
        id: 'manager',
        name: team.manager.displayName,
        aliases: team.manager.aliases,
      }),
    ).toBe(true);
    expect(
      matchesAcceptedName('Old Trafford', {
        id: 'stadium',
        name: team.stadium.displayName,
        aliases: team.stadium.aliases,
      }),
    ).toBe(true);
    expect(
      matchesAcceptedName('Trafford', {
        id: 'stadium',
        name: team.stadium.displayName,
        aliases: team.stadium.aliases,
      }),
    ).toBe(false);
  });
});

describe('round rules', () => {
  it('should score only correct targets and lock a missed answer', () => {
    const missed = answer(createRound(), 'lb', false, 'Luke Shaw');
    expect(missed.answers.lb).toBe('missed');
    expect(missed.mistakes).toBe(1);
    expect(scoreRound(missed)).toBe(0);
    expect(
      reduceRound(
        missed,
        {
          type: 'resolve',
          roundId: missed.roundId,
          targetId: 'lb',
          correct: true,
          answerName: 'Luke Shaw',
        },
        targetIds,
      ),
    ).toBe(missed);
  });

  it('should ignore guesses without a selected target and invalid targets', () => {
    const initial = createRound();
    expect(
      reduceRound(
        initial,
        {
          type: 'resolve',
          roundId: initial.roundId,
          targetId: 'st',
          correct: true,
          answerName: 'Benjamin Šeško',
        },
        targetIds,
      ),
    ).toBe(initial);
    expect(reduceRound(initial, { type: 'select', targetId: 'unknown' }, targetIds)).toBe(initial);
  });

  it('should end on the third mistake and leave the other targets unattempted', () => {
    let round = answer(createRound(), 'st', true, 'Benjamin Šeško');
    for (const targetId of ['lb', 'lcb']) round = answer(round, targetId, false, 'A player');
    round = answer(round, 'manager', false, team.manager.displayName);
    expect(round.ended).toBe(true);
    expect(round.endReason).toBe('mistakes');
    expect(round.mistakes).toBe(3);
    expect(Object.keys(round.answers)).toHaveLength(4);
    expect(scoreRound(round)).toBe(1);
    expect(
      answer(round, 'stadium', true, team.stadium.displayName).answers.stadium,
    ).toBeUndefined();
  });

  it('should finish when all 13 targets are resolved', () => {
    let round = createRound();
    for (const targetId of targetIds) round = answer(round, targetId, true, 'answer');
    expect(round.ended).toBe(true);
    expect(round.endReason).toBe('completed');
    expect(scoreRound(round)).toBe(13);
    expect(round.mistakes).toBe(0);
  });

  it('should reveal unattempted answers without changing score or mistake count', () => {
    let round = answer(createRound(), 'st', true, 'Benjamin Šeško');
    for (const targetId of ['lb', 'lcb', 'manager'])
      round = answer(round, targetId, false, 'Wrong');
    const revealed = reduceRound(
      round,
      { type: 'reveal', roundId: round.roundId, answers: { stadium: team.stadium.displayName } },
      targetIds,
    );
    expect(revealed.revealedAnswers.stadium).toBe(team.stadium.displayName);
    expect(revealed.answers.stadium).toBeUndefined();
    expect(scoreRound(revealed)).toBe(1);
    expect(revealed.mistakes).toBe(3);
  });

  it('should allow a perfect round and restart all state', () => {
    let round = createRound();
    for (const slot of team.lineup)
      round = answer(round, slot.id, true, getPlayer(team, slot).name);
    round = answer(round, 'manager', true, team.manager.displayName);
    round = answer(round, 'stadium', true, team.stadium.displayName);
    expect(scoreRound(round)).toBe(13);
    expect(round.ended).toBe(true);
    expect(round.mistakes).toBe(0);
    expect(reduceRound(round, { type: 'restart' }, targetIds)).toEqual(createRound(1));
  });

  it('should resolve a pending guess for its target when another target is selected', () => {
    const selected = reduceRound(createRound(), { type: 'select', targetId: 'st' }, targetIds);
    const changedSelection = reduceRound(selected, { type: 'select', targetId: 'lw' }, targetIds);
    const resolved = reduceRound(
      changedSelection,
      {
        type: 'resolve',
        roundId: selected.roundId,
        targetId: 'st',
        correct: true,
        answerName: 'Benjamin Šeško',
      },
      targetIds,
    );

    expect(resolved.answers.st).toBe('correct');
    expect(resolved.selectedId).toBe('lw');
  });

  it('should ignore a pending guess from before a restart', () => {
    const selected = reduceRound(createRound(), { type: 'select', targetId: 'st' }, targetIds);
    const restarted = reduceRound(selected, { type: 'restart' }, targetIds);
    const nextRound = reduceRound(restarted, { type: 'select', targetId: 'st' }, targetIds);
    const staleResult = reduceRound(
      nextRound,
      {
        type: 'resolve',
        roundId: selected.roundId,
        targetId: 'st',
        correct: true,
        answerName: 'Benjamin Šeško',
      },
      targetIds,
    );

    expect(staleResult).toBe(nextRound);
    expect(staleResult.answers.st).toBeUndefined();
  });

  it('should ignore an old reveal and reject reveals during an active round', () => {
    const active = createRound();
    const activeReveal = reduceRound(
      active,
      { type: 'reveal', roundId: active.roundId, answers: { stadium: team.stadium.displayName } },
      targetIds,
    );
    let ended = active;
    for (const targetId of ['lb', 'lcb', 'manager'])
      ended = answer(ended, targetId, false, 'Wrong');
    const restarted = reduceRound(ended, { type: 'restart' }, targetIds);
    const staleReveal = reduceRound(
      restarted,
      { type: 'reveal', roundId: ended.roundId, answers: { stadium: team.stadium.displayName } },
      targetIds,
    );

    expect(activeReveal).toBe(active);
    expect(staleReveal).toBe(restarted);
    expect(staleReveal.revealedAnswers).toEqual({});
  });
});

describe('reviewed lineup integrity', () => {
  it('should have eleven distinct players and a complete set of 13 quiz targets', () => {
    expect(team.lineup).toHaveLength(11);
    expect(new Set(team.lineup.map((slot) => slot.playerId)).size).toBe(11);
    expect(new Set(team.lineup.map((slot) => slot.number)).size).toBe(11);
    expect(new Set(team.lineup.map((slot) => slot.id)).size).toBe(11);
    expect(toPublicTeam(team).teamTargets.map((target) => target.id)).toEqual([
      'manager',
      'stadium',
    ]);
    expect(targetIds).toHaveLength(13);
    for (const slot of team.lineup) {
      expect(getPlayer(team, slot).nationality.length).toBeGreaterThan(0);
      expect(slot.x).toBeGreaterThan(0);
      expect(slot.x).toBeLessThan(100);
      expect(slot.y).toBeGreaterThan(0);
      expect(slot.y).toBeLessThan(100);
    }
  });
});
