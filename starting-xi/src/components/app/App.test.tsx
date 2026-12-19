// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited, toPublicTeam } from '../../data/teams';
import App from './App';

describe('App', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('should open the selected team quiz from the collection screen', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App team={toPublicTeam(manchesterUnited)} />);

    await user.click(screen.getByRole('button', { name: /Play this team/ }));

    expect(screen.getByRole('heading', { name: 'Manchester United' })).toBeTruthy();
    expect(screen.getByRole('progressbar', { name: 'Quiz targets resolved' })).toBeTruthy();
  });
});
