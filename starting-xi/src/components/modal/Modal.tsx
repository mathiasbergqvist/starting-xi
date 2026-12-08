import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { Icon } from '../visuals';

import componentStyles from './Modal.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type ModalProps = {
  title: string;
  children: ReactNode;
  onClose: () => void;
};

export function Modal({ title, children, onClose }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) onClose();
    };
    dialog?.addEventListener('click', closeOnBackdrop);
    return () => dialog?.removeEventListener('click', closeOnBackdrop);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className={localClass(styles, 'modal')}
      aria-labelledby={titleId}
      onCancel={onClose}
    >
      <div className={localClass(styles, 'modal-top')}>
        <h2 id={titleId}>{title}</h2>
        <button
          className={localClass(styles, 'icon-button')}
          aria-label="Close dialog"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
