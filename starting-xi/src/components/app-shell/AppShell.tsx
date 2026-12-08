import type { ReactNode } from 'react';
import { Icon } from '../visuals';
import componentStyles from './AppShell.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };

type AppShellProps = {
  children: ReactNode;
  onHome: () => void;
  onShowRules: () => void;
};

export function AppShell({ children, onHome, onShowRules }: AppShellProps) {
  return (
    <>
      <header className={localClass(styles, 'site-header')}>
        <div className={localClass(styles, 'header-inner page-width')}>
          <button
            className={localClass(styles, 'brand')}
            onClick={onHome}
            aria-label="Starting XI home"
          >
            <span className={localClass(styles, 'brand-mark')}>
              <span />
              <span />
              <span />
            </span>
            <span>
              STARTING<span className={localClass(styles, 'brand-xi')}>XI</span>
              <small>THE LINEUP QUIZ</small>
            </span>
          </button>
          <button className={localClass(styles, 'how-button')} onClick={onShowRules}>
            <Icon name="help" size={18} /> How to play
          </button>
        </div>
      </header>
      {children}
      <footer className={localClass(styles, 'site-footer page-width')}>
        <span className={localClass(styles, 'footer-brand')}>
          STARTING XI<span>Built for the love of the game.</span>
        </span>
        <span>An independent football quiz.</span>
      </footer>
    </>
  );
}
