// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited as team, toPublicTeam } from '../../data/teams';
import { createRound } from '../../game/quiz';
import { GameScreen } from './GameScreen';

afterEach(cleanup);

describe('GameScreen', () => {
  it('should expose the team formation and return-home action', async () => {
    const user = userEvent.setup();
    const onHome = vi.fn();
    render(
      <GameScreen
        round={createRound()}
        team={toPublicTeam(team)}
        dispatch={vi.fn()}
        onHome={onHome}
        onRestart={vi.fn()}
        onRequestRestart={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Manchester United' })).toBeTruthy();
    expect(screen.getByText(team.formation)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: /All teams/ }));
    expect(onHome).toHaveBeenCalledOnce();
  });
});
