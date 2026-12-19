// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getPlayer, manchesterUnited as team, toPublicTeam } from '../../data/teams';
import { createRound } from '../../game/quiz';
import { PlayerMarker } from './PlayerMarker';

afterEach(cleanup);

describe('PlayerMarker', () => {
  it('should announce the hidden player clues and select the position', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const publicTeam = toPublicTeam(team);
    const slot = publicTeam.lineup[0];
    render(<PlayerMarker slot={slot} round={createRound()} onSelect={onSelect} />);

    const marker = screen.getByRole('button');
    const accessibleName = marker.getAttribute('aria-label') ?? '';
    expect(accessibleName).toContain(slot.roleName);
    expect(accessibleName).toContain('not guessed');
    expect(marker.getAttribute('aria-pressed')).toBe('false');
    expect(accessibleName).not.toContain(getPlayer(team, team.lineup[0]).name);
    await user.click(marker);

    expect(onSelect).toHaveBeenCalledWith(slot.id);
  });
});
