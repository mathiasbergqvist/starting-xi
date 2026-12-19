import type { PublicTeamTarget } from '../../data/teams';
import type { Round } from '../../game/quiz';
import componentStyles from './TeamTargets.module.css';
import { localClass } from '../../styles/localClass';

type TeamTargetsProps = {
  targets: PublicTeamTarget[];
  round: Round;
  onSelect: (targetId: string) => void;
};

export function TeamTargets({ targets, round, onSelect }: TeamTargetsProps) {
  return (
    <section className={localClass(componentStyles, 'team-targets')} aria-label="Team targets">
      <h2>Club knowledge</h2>
      <div className={localClass(componentStyles, 'target-list')}>
        {targets.map((target) => {
          const status = round.answers[target.id];
          const selected = round.selectedId === target.id;
          return (
            <button
              key={target.id}
              type="button"
              className={localClass(
                componentStyles,
                `target-button ${selected ? 'selected' : ''} ${status ?? ''}`,
              )}
              onClick={() => onSelect(target.id)}
              aria-pressed={selected}
              aria-label={`${target.label}${status || round.ended ? `, ${round.revealedAnswers[target.id] ?? 'Answer unavailable'}, ${status ?? 'unattempted'}` : ', not answered'}`}
            >
              <span className={localClass(componentStyles, 'target-copy')}>
                <span className={localClass(componentStyles, 'target-kind')}>
                  {target.kind === 'manager' ? 'WHO LEADS THE TEAM?' : 'WHERE DO THEY PLAY?'}
                </span>
                <strong>{target.label}</strong>
              </span>
              <span className={localClass(componentStyles, 'target-answer')}>
                {status || round.ended
                  ? (round.revealedAnswers[target.id] ?? 'Answer unavailable')
                  : 'Name it'}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
