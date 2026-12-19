// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited, toPublicTeam } from '../../data/teams';
import { createRound } from '../../game/quiz';
import { TeamTargets } from './TeamTargets';

afterEach(cleanup);

describe('TeamTargets', () => {
  it('should announce the manager and stadium targets and select one', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <TeamTargets
        targets={toPublicTeam(manchesterUnited).teamTargets}
        round={createRound()}
        onSelect={onSelect}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Manager, not answered' }));

    expect(screen.getByRole('button', { name: 'Home stadium, not answered' })).toBeTruthy();
    expect(onSelect).toHaveBeenCalledWith('manager');
  });
});
