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
    const selected = reduceRound(team, createRound(), { type: 'select', slotId: slot.id });
    const round = reduceRound(team, selected, { type: 'guess', value: 'wrong' });
    render(<RoundStatus round={round} resolved={1} />);

    expect(
      screen.getByRole('progressbar', { name: 'Positions resolved' }).getAttribute('aria-valuenow'),
    ).toBe('1');
    expect(screen.getByLabelText('2 mistakes remaining')).toBeTruthy();
  });
});
