// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AppShell } from './AppShell';

afterEach(cleanup);

describe('AppShell', () => {
  it('should render its header, content, and footer actions', async () => {
    const user = userEvent.setup();
    const onHome = vi.fn();
    const onShowRules = vi.fn();
    render(
      <AppShell onHome={onHome} onShowRules={onShowRules}>
        <main>Quiz content</main>
      </AppShell>,
    );

    expect(screen.getByRole('main').textContent).toContain('Quiz content');
    expect(screen.getByText('An independent football quiz.')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Starting XI home' }));
    await user.click(screen.getByRole('button', { name: 'How to play' }));

    expect(onHome).toHaveBeenCalledOnce();
    expect(onShowRules).toHaveBeenCalledOnce();
  });
});
