import type { PublicTeamQuiz } from '../../data/teams';
import { Icon } from '../visuals';

import componentStyles from './LineupInfo.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
export function LineupInfo({ team, className }: { team: PublicTeamQuiz; className?: string }) {
  const reviewedDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${team.reviewedAt}T12:00:00Z`));
  return (
    <details className={`${localClass(styles, 'lineup-info')} ${className ?? ''}`}>
      <summary>
        <span>
          <Icon name="info" size={16} /> About this lineup
        </span>
        <span className={localClass(styles, 'details-plus')}>+</span>
      </summary>
      <p>{team.selectionNote}</p>
      <p className={localClass(styles, 'reviewed')}>Reviewed {reviewedDate} · 2026/27 squad</p>
      <div className={localClass(styles, 'source-links')}>
        {team.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
        ))}
      </div>
    </details>
  );
}
