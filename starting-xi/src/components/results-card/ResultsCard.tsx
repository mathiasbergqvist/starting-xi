import { manchesterUnited as team } from '../../data/teams';
import { scoreRound } from '../../game/quiz';
import type { Round } from '../../game/quiz';
import { Icon } from '../visuals';

import componentStyles from './ResultsCard.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type ResultsCardProps = {
  round: Round;
  onRestart: () => void;
};

export function ResultsCard({ round, onRestart }: ResultsCardProps) {
  const score = scoreRound(round);
  const unattempted = team.lineup.length - Object.keys(round.answers).length;

  return (
    <section className={localClass(styles, 'results-card')} aria-labelledby="results-heading">
      <div className={localClass(styles, `result-emblem ${score === 11 ? 'perfect' : ''}`)}>
        <Icon name="trophy" size={30} />
      </div>
      <span className={localClass(styles, 'eyebrow muted results-eyebrow')}>
        {score === 11 ? 'A PERFECT ELEVEN' : 'FULL TIME'}
      </span>
      <h2 id="results-heading">
        {score === 11
          ? 'You know your United.'
          : score >= 8
            ? 'You know your football.'
            : score >= 4
              ? 'A solid starting point.'
              : 'There’s always next match.'}
      </h2>
      <div className={localClass(styles, 'final-score')}>
        {score}
        <span>/ 11</span>
      </div>
      <p>
        {round.endReason === 'mistakes'
          ? 'Three mistakes. The final whistle.'
          : 'Every position resolved.'}
        <br />
        Your full lineup is on the pitch.
      </p>
      <div className={localClass(styles, 'result-stats')}>
        <span>
          <strong>{score}</strong>Correct
        </span>
        <span>
          <strong>{round.mistakes}</strong>Missed
        </span>
        <span>
          <strong>{unattempted}</strong>Unattempted
        </span>
      </div>
      <button className={localClass(styles, 'button primary wide')} onClick={onRestart}>
        <Icon name="restart" size={17} /> Play again
      </button>
    </section>
  );
}
