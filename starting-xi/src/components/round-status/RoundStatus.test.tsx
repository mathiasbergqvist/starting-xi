// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { manchesterUnited as team } from '../../data/teams';
import { createRound, reduceRound } from '../../game/quiz';
import { RoundStatus } from './RoundStatus';

afterEach(cleanup);

describe('RoundStatus', () => {
  it('should report the resolved position count and mistakes remaining', () => {
    const slot = team.lineup[0];
    const targetIds = [...team.lineup.map((item) => item.id), 'manager', 'stadium'];
    const selected = reduceRound(createRound(), { type: 'select', targetId: slot.id }, targetIds);
    const round = reduceRound(
      selected,
      {
        type: 'resolve',
        roundId: selected.roundId,
        targetId: slot.id,
        correct: false,
        answerName: 'Player',
      },
      targetIds,
    );
    render(<RoundStatus round={round} resolved={1} targetIds={targetIds} />);

    expect(
      screen
        .getByRole('progressbar', { name: 'Quiz targets resolved' })
        .getAttribute('aria-valuenow'),
    ).toBe('1');
    expect(screen.getByLabelText('2 mistakes remaining')).toBeTruthy();
  });
});
