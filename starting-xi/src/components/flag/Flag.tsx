import type { CountryCode } from '../../data/teams';
import type { ReactNode } from 'react';
import componentStyles from './Flag.module.css';
import { localClass } from '../../styles/localClass';

const styles = componentStyles;

export function Flag({ country, label }: { country: CountryCode; label: string }) {
  const designs: Record<CountryCode, ReactNode> = {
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
    <svg className={localClass(styles, 'flag')} viewBox="0 0 24 18" role="img" aria-label={label}>
      {designs[country]}
    </svg>
  );
}
