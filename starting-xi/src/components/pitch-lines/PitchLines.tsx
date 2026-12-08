import componentStyles from './PitchLines.module.css';
import { localClass } from '../../styles/localClass';

const styles = componentStyles;

export function PitchLines() {
  return (
    <svg
      className={localClass(styles, 'pitch-lines')}
      viewBox="0 0 600 650"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="18" y="18" width="564" height="614" rx="2" />
        <path d="M18 325h564" />
        <circle cx="300" cy="325" r="65" />
        <circle cx="300" cy="325" r="2" fill="currentColor" />
        <path d="M170 18v100h260V18m-200 0v39h140V18M170 632V532h260v100m-200 0v-39h140v39" />
        <path d="M246 118a65 65 0 0 0 108 0M246 532a65 65 0 0 1 108 0" />
        <path d="M255 18V8h90v10m-90 614v10h90v-10" />
        <path d="M18 30a12 12 0 0 0 12-12m540 0a12 12 0 0 0 12 12M18 620a12 12 0 0 1 12 12m540 0a12 12 0 0 1 12-12" />
      </g>
    </svg>
  );
}
