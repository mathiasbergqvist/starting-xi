// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockNativeDialogMethods } from '../../test/nativeDialog';
import { Modal } from './Modal';

let restoreDialogMethods: (() => void) | undefined;

describe('Modal', () => {
  beforeEach(() => {
    restoreDialogMethods = mockNativeDialogMethods();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    restoreDialogMethods?.();
  });

  it('should open as a labelled dialog and render its content', () => {
    render(
      <Modal title="Match rules" onClose={vi.fn()}>
        <p>Pick a shirt and name the player.</p>
      </Modal>,
    );

    expect(screen.getByRole('dialog', { name: 'Match rules' }).hasAttribute('open')).toBe(true);
    expect(screen.getByText('Pick a shirt and name the player.')).toBeTruthy();
  });

  it('should call onClose from the close button and on Escape', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal title="Match rules" onClose={onClose}>
        <p>Quiz instructions</p>
      </Modal>,
    );

    const dialog = screen.getByRole('dialog', { name: 'Match rules' });
    await user.click(screen.getByRole('button', { name: 'Close dialog' }));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent(dialog, new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it('should call onClose when the dialog backdrop is clicked', () => {
    const onClose = vi.fn();
    render(
      <Modal title="Match rules" onClose={onClose}>
        <p>Quiz instructions</p>
      </Modal>,
    );

    fireEvent.click(screen.getByRole('dialog', { name: 'Match rules' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
