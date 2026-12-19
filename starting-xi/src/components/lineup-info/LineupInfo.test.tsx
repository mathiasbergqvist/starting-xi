// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { manchesterUnited as team, toPublicTeam } from '../../data/teams';
import { LineupInfo } from './LineupInfo';

afterEach(cleanup);

describe('LineupInfo', () => {
  it('should reveal lineup notes and source links when expanded', async () => {
    const user = userEvent.setup();
    render(<LineupInfo team={toPublicTeam(team)} />);

    await user.click(screen.getByText('About this lineup'));

    expect(screen.getByText(team.selectionNote)).toBeTruthy();
    expect(screen.getByRole('link', { name: team.sources[0].label }).getAttribute('href')).toBe(
      team.sources[0].url,
    );
  });
});
