// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { manchesterUnited as team } from '../../data/teams';
import { createRound, reduceRound } from '../../game/quiz';
import { AnswerPanel } from './AnswerPanel';

afterEach(cleanup);

describe('AnswerPanel', () => {
  it('should submit the typed guess for the selected position', async () => {
    const user = userEvent.setup();
    const dispatch = vi.fn();
    const round = reduceRound(team, createRound(), { type: 'select', slotId: 'st' });
    render(<AnswerPanel round={round} dispatch={dispatch} />);

    const guessInput = screen.getByRole('textbox', { name: 'Who is this player?' });
    await user.type(guessInput, 'Sesko');
    await user.click(screen.getByRole('button', { name: 'Submit guess' }));

    expect(dispatch).toHaveBeenCalledWith({ type: 'guess', value: 'Sesko' });
  });
});
