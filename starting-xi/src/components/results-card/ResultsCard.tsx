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
  totalTargets: number;
};

export function ResultsCard({ round, onRestart, totalTargets }: ResultsCardProps) {
  const score = scoreRound(round);
  const perfect = score === totalTargets;
  const unattempted = totalTargets - Object.keys(round.answers).length;

  return (
    <section className={localClass(styles, 'results-card')} aria-labelledby="results-heading">
      <div className={localClass(styles, `result-emblem ${perfect ? 'perfect' : ''}`)}>
        <Icon name="trophy" size={30} />
      </div>
      <span className={localClass(styles, 'eyebrow muted results-eyebrow')}>
        {perfect ? 'A PERFECT ROUND' : 'FULL TIME'}
      </span>
      <h2 id="results-heading">
        {perfect
          ? 'You know your United.'
          : score >= 8
            ? 'You know your football.'
            : score >= 4
              ? 'A solid starting point.'
              : 'There’s always next match.'}
      </h2>
      <div className={localClass(styles, 'final-score')}>
        {score}
        <span>/ {totalTargets}</span>
      </div>
      <p>
        {round.endReason === 'mistakes'
          ? 'Three mistakes. The final whistle.'
          : 'Every target resolved.'}
        <br />
        Your answers are ready to review.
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
