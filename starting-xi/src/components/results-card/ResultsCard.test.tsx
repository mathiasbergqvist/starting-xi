// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited as team } from '../../data/teams';
import { createRound, reduceRound } from '../../game/quiz';
import { ResultsCard } from './ResultsCard';

afterEach(cleanup);

describe('ResultsCard', () => {
  it('should show the final score and offer to restart', async () => {
    const user = userEvent.setup();
    const onRestart = vi.fn();
    let round = createRound();
    const targetIds = [...team.lineup.map((slot) => slot.id), 'manager', 'stadium'];
    for (const slot of team.lineup.slice(0, 3)) {
      round = reduceRound(round, { type: 'select', targetId: slot.id }, targetIds);
      round = reduceRound(
        round,
        {
          type: 'resolve',
          roundId: round.roundId,
          targetId: slot.id,
          correct: false,
          answerName: 'Player',
        },
        targetIds,
      );
    }
    render(<ResultsCard round={round} onRestart={onRestart} totalTargets={targetIds.length} />);

    expect(screen.getByRole('heading', { name: 'There’s always next match.' })).toBeTruthy();
    expect(screen.getByText('Three mistakes. The final whistle.', { exact: false })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Play again' }));
    expect(onRestart).toHaveBeenCalledOnce();
  });
});
