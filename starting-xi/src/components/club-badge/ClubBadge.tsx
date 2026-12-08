import componentStyles from './ClubBadge.module.css';
import { localClass } from '../../styles/localClass';

const styles = componentStyles;

export function ClubBadge({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={localClass(styles, `club-badge ${small ? 'small' : ''}`)}
      viewBox="0 0 80 92"
      role="img"
      aria-label="Manchester United monogram"
    >
      <path d="M6 8h68v45c0 17-34 32-34 32S6 70 6 53Z" fill="#c92d3e" />
      <path
        d="M12 14h56v38c0 13-28 26-28 26S12 65 12 52Z"
        fill="none"
        stroke="#f5cd79"
        strokeWidth="1.4"
      />
      <path d="m25 26 6 6 9-11 9 11 6-6-3 15H28Z" fill="#f5cd79" />
      <path d="M26 49v15h5V53l9 10 9-10v11h5V49h-7l-7 8-7-8Z" fill="#fff" />
      <path d="M25 44h30" stroke="#f5cd79" strokeWidth="1.5" />
    </svg>
  );
}
