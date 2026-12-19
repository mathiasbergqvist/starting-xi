// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited, toPublicTeam } from '../../data/teams';
import { SelectionScreen } from './SelectionScreen';

afterEach(cleanup);

describe('SelectionScreen', () => {
  it('should start the selected team quiz', async () => {
    const user = userEvent.setup();
    const onPlay = vi.fn();
    render(
      <SelectionScreen team={toPublicTeam(manchesterUnited)} onPlay={onPlay} inProgress={false} />,
    );

    await user.click(screen.getByRole('button', { name: /Play this team/ }));
    expect(onPlay).toHaveBeenCalledOnce();
  });
});
