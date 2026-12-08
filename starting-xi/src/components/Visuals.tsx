import type { CountryCode } from '../data/teams';

export function Icon({
  name,
  size = 20,
}: {
  name:
    'check' | 'close' | 'restart' | 'info' | 'chevron' | 'trophy' | 'target' | 'shield' | 'help';
  size?: number;
}) {
  const paths = {
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    restart: (
      <>
        <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    chevron: <path d="m14 6-6 6 6 6" />,
    trophy: (
      <>
        <path d="M8 3h8v6a4 4 0 0 1-8 0V3ZM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v6m-5 2h10" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9a3 3 0 1 1 5 2c-1 .5-2 1-2 3m0 3h.01" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function ClubBadge({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={`club-badge ${small ? 'small' : ''}`}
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

export function Shirt({
  number,
  goalkeeper = false,
  ghost = false,
}: {
  number?: number;
  goalkeeper?: boolean;
  ghost?: boolean;
}) {
  const fill = ghost ? '#f4faf0' : goalkeeper ? '#e9d37b' : '#d9424f';
  return (
    <svg className="shirt-svg" viewBox="0 0 80 76" aria-hidden="true">
      <path
        d="m23 8 9-4c4 4 12 4 16 0l9 4 19 16-12 14-8-6v39H24V32l-8 6L4 24Z"
        fill="#000"
        opacity=".12"
        transform="translate(0 3)"
      />
      <path d="m23 6 9-4c4 4 12 4 16 0l9 4 19 16-12 14-8-6v39H24V30l-8 6L4 22Z" fill={fill} />
      <path d="m23 6 5 22v41h-4V30l-8 6L4 22Z" fill="#000" opacity={ghost ? '.025' : '.06'} />
      <path d="m57 6-5 22v41h4V30l8 6 12-14Z" fill="#fff" opacity=".09" />
      <path
        d="M32 2c4 4 12 4 16 0l-2 6c-4 3-8 3-12 0Z"
        fill={goalkeeper ? '#79682d' : ghost ? '#bad0b2' : '#a92436'}
      />
      <path
        d="m7 20 11 12m55-12L62 32"
        stroke={goalkeeper ? '#9d8742' : ghost ? '#d4e2cc' : '#f7d8d6'}
        strokeWidth="3"
      />
      {number !== undefined && (
        <text
          x="40"
          y="49"
          textAnchor="middle"
          fill={goalkeeper ? '#3f422d' : '#fff'}
          fontSize="27"
          fontWeight="750"
          fontFamily="Arial, sans-serif"
        >
          {number}
        </text>
      )}
    </svg>
  );
}

export function Flag({ country, label }: { country: CountryCode; label: string }) {
  const designs: Record<CountryCode, React.ReactNode> = {
    BE: (
      <>
        <path fill="#222" d="M0 0h8v18H0z" />
        <path fill="#f5d345" d="M8 0h8v18H8z" />
        <path fill="#d94449" d="M16 0h8v18h-8z" />
      </>
    ),
    PT: (
      <>
        <path fill="#18744b" d="M0 0h10v18H0z" />
        <path fill="#e34a4f" d="M10 0h14v18H10z" />
        <circle cx="10" cy="9" r="3.2" fill="#f4d06e" />
        <path d="M8.5 7h3v4l-1.5 1-1.5-1Z" fill="#f9f7f0" />
      </>
    ),
    NL: (
      <>
        <path fill="#c4424b" d="M0 0h24v6H0z" />
        <path fill="#fff" d="M0 6h24v6H0z" />
        <path fill="#405e9b" d="M0 12h24v6H0z" />
      </>
    ),
    AR: (
      <>
        <path fill="#8fc5e6" d="M0 0h24v18H0z" />
        <path fill="#fff" d="M0 6h24v6H0z" />
        <circle cx="12" cy="9" r="1.7" fill="#e5b653" />
      </>
    ),
    'GB-ENG': (
      <>
        <path fill="#fff" d="M0 0h24v18H0z" />
        <path fill="#d13e4f" d="M10 0h4v18h-4z" />
        <path fill="#d13e4f" d="M0 7h24v4H0z" />
      </>
    ),
    CM: (
      <>
        <path fill="#26805a" d="M0 0h8v18H0z" />
        <path fill="#c63e4a" d="M8 0h8v18H8z" />
        <path fill="#f0cc4a" d="M16 0h8v18h-8z" />
        <path fill="#f6d85d" d="m12 5 1 2.7h3l-2.4 1.7.9 2.8-2.5-1.7-2.5 1.7.9-2.8L8 7.7h3Z" />
      </>
    ),
    BR: (
      <>
        <path fill="#25814e" d="M0 0h24v18H0z" />
        <path fill="#efd34c" d="m12 2 10 7-10 7L2 9Z" />
        <circle cx="12" cy="9" r="4" fill="#36578a" />
        <path d="m8.4 7.5 7.2 2" stroke="#fff" strokeWidth=".8" />
      </>
    ),
    SI: (
      <>
        <path fill="#fff" d="M0 0h24v6H0z" />
        <path fill="#4168ac" d="M0 6h24v6H0z" />
        <path fill="#d64a54" d="M0 12h24v6H0z" />
        <path d="M4 3h5v5L6.5 10 4 8Z" fill="#4673b3" stroke="#d64a54" strokeWidth=".6" />
        <path d="m4.5 7 2-2 2 2" fill="#fff" />
      </>
    ),
  };
  return (
    <svg className="flag" viewBox="0 0 24 18" role="img" aria-label={label}>
      {designs[country]}
    </svg>
  );
}

export function PitchLines() {
  return (
    <svg
      className="pitch-lines"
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
