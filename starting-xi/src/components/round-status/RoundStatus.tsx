import { MAX_MISTAKES } from '../../game/quiz';
import type { Round } from '../../game/quiz';
import { Icon } from '../visuals';
import { manchesterUnited as team } from '../../data/teams';

import componentStyles from './RoundStatus.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type RoundStatusProps = {
  round: Round;
  resolved: number;
};

function Mistakes({ mistakes }: { mistakes: number }) {
  const remaining = MAX_MISTAKES - mistakes;
  return (
    <div className={localClass(styles, 'mistakes')} aria-label={`${remaining} mistakes remaining`}>
      <div className={localClass(styles, 'life-icons')} aria-hidden="true">
        {Array.from({ length: MAX_MISTAKES }, (_, index) => (
          <span
            key={index}
            className={localClass(styles, `life ${index < remaining ? 'available' : 'used'}`)}
          >
            <Icon name="close" size={16} />
          </span>
        ))}
      </div>
      <span>
        <strong>{remaining}</strong> {remaining === 1 ? 'mistake' : 'mistakes'} left
      </span>
    </div>
  );
}

export function RoundStatus({ round, resolved }: RoundStatusProps) {
  return (
    <div className={localClass(styles, 'round-status')}>
      <span className={localClass(styles, 'eyebrow muted round-status-label')}>
        {round.ended ? 'ROUND FINISHED' : 'YOUR ROUND'}
      </span>
      <Mistakes mistakes={round.mistakes} />
      <div
        className={localClass(styles, 'progress-track')}
        role="progressbar"
        aria-label="Positions resolved"
        aria-valuemin={0}
        aria-valuemax={team.lineup.length}
        aria-valuenow={resolved}
      >
        {team.lineup.map((slot) => (
          <span key={slot.id} className={localClass(styles, round.answers[slot.id] || '')} />
        ))}
      </div>
      <div className={localClass(styles, 'progress-caption')}>
        <span>
          {resolved} of {team.lineup.length} positions resolved
        </span>
        <span>{round.ended ? 'Full time' : 'No timer'}</span>
      </div>
    </div>
  );
}
