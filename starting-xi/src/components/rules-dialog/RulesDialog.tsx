import { Icon } from '../visuals';
import { Modal } from '../modal';

import componentStyles from './RulesDialog.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type RulesDialogProps = {
  onClose: () => void;
};

export function RulesDialog({ onClose }: RulesDialogProps) {
  return (
    <Modal title="A little match prep" onClose={onClose}>
      <div className={localClass(styles, 'rules-content')}>
        <p>
          One club. Eleven players, a manager and a home stadium. Three mistakes. How well do you
          know your football?
        </p>
        <ol>
          <li>
            <strong>Pick a target.</strong> Choose a shirt, the manager or the home stadium. Player
            clues include position, shirt number and nationality.
          </li>
          <li>
            <strong>Name it.</strong> A surname or full name works for players. Small typos and
            missing accents are fine for every target.
          </li>
          <li>
            <strong>Make it count.</strong> A wrong guess reveals and locks that target. Your third
            mistake ends the round.
          </li>
        </ol>
        <div className={localClass(styles, 'note')}>
          <Icon name="info" />
          <p>
            Names of four letters or fewer need exact spelling. Longer names allow one typo, or two
            for names of nine letters or more. Incomplete names don’t count. There’s no timer.
          </p>
        </div>
      </div>
      <button className={localClass(styles, 'button primary wide')} onClick={onClose}>
        Got it. Let’s play.
      </button>
    </Modal>
  );
}
