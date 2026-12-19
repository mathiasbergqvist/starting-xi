import { Modal } from '../modal';

import componentStyles from './RestartDialog.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type RestartDialogProps = {
  onClose: () => void;
  onRestart: () => void;
};

export function RestartDialog({ onClose, onRestart }: RestartDialogProps) {
  return (
    <Modal title="Start a fresh round?" onClose={onClose}>
      <p className={localClass(styles, 'modal-copy')}>
        Your score will reset and all thirteen quiz targets will be hidden again.
      </p>
      <div className={localClass(styles, 'modal-actions')}>
        <button
          className={localClass(styles, 'button secondary modal-action-button')}
          onClick={onClose}
        >
          Keep playing
        </button>
        <button
          className={localClass(styles, 'button primary modal-action-button')}
          onClick={onRestart}
        >
          Restart round
        </button>
      </div>
    </Modal>
  );
}
