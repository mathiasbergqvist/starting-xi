// @vitest-environment jsdom

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNativeDialogMethods } from '../../test/nativeDialog';
import { RulesDialog } from './RulesDialog';

let restoreDialogMethods: (() => void) | undefined;

describe('RulesDialog', () => {
  beforeEach(() => {
    restoreDialogMethods = mockNativeDialogMethods();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    restoreDialogMethods?.();
  });

  it('should present the rules and close when the player is ready', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<RulesDialog onClose={onClose} />);

    expect(screen.getByRole('dialog', { name: 'A little match prep' })).toBeTruthy();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    await user.click(screen.getByRole('button', { name: 'Got it. Let’s play.' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
