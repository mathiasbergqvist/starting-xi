// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNativeDialogMethods } from '../../test/nativeDialog';
import { RestartDialog } from './RestartDialog';

let restoreDialogMethods: (() => void) | undefined;

describe('RestartDialog', () => {
  beforeEach(() => {
    restoreDialogMethods = mockNativeDialogMethods();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    restoreDialogMethods?.();
  });

  it('should confirm a fresh round before restarting', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onRestart = vi.fn();
    render(<RestartDialog onClose={onClose} onRestart={onRestart} />);

    expect(screen.getByRole('dialog', { name: 'Start a fresh round?' })).toBeTruthy();
    expect(screen.getByText(/thirteen quiz targets will be hidden again/)).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Restart round' }));

    expect(onRestart).toHaveBeenCalledOnce();
  });
});
