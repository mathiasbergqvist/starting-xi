import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { getPlayer, manchesterUnited as team } from '../../data/teams';
import { findNextUnresolvedSlot } from './AnswerPanel.utils';
import type { Round, RoundAction } from '../../game/quiz';
import { Flag, Icon, Shirt } from '../visuals';

import componentStyles from './AnswerPanel.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type AnswerPanelProps = {
  round: Round;
  dispatch: (action: RoundAction) => void;
  className?: string;
};

export function AnswerPanel({ round, dispatch, className }: AnswerPanelProps) {
  const [guess, setGuess] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const slot = team.lineup.find((item) => item.id === round.selectedId);
  const player = slot ? getPlayer(team, slot) : null;
  const status = slot ? round.answers[slot.id] : null;

  useEffect(() => {
    // Keep the page stationary when a shirt is selected, including on mobile.
    if (round.selectedId && !status && !round.ended)
      inputRef.current?.focus({ preventScroll: true });
  }, [round.selectedId, status, round.ended]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch({ type: 'guess', value: guess });
    setGuess('');
  }

  function nextPlayer() {
    const next = findNextUnresolvedSlot(round.selectedId, team.lineup, round.answers);
    if (next) dispatch({ type: 'select', slotId: next.id });
  }

  return (
    <section
      id="answer-panel"
      className={`${localClass(styles, `answer-card ${slot ? 'has-selection' : ''}`)} ${className ?? ''}`}
      aria-label="Your guess"
    >
      <div className={localClass(styles, 'answer-eyebrow')}>
        <span className={localClass(styles, 'eyebrow muted answer-eyebrow-label')}>
          YOUR NEXT NAME
        </span>
        <span className={localClass(styles, 'keyboard-key')}>XI</span>
      </div>
      {!slot || !player ? (
        <div className={localClass(styles, 'empty-selection')}>
          <div className={localClass(styles, 'empty-shirt')}>
            <Shirt number={11} ghost />
          </div>
          <h2>Who’s in your XI?</h2>
          <p>
            Pick a shirt on the pitch.
            <br />
            We’ll give you the clues.
          </p>
          <span className={localClass(styles, 'selection-prompt')}>
            <span className={localClass(styles, 'mini-cursor')}>↖</span> Select any player to start
          </span>
        </div>
      ) : (
        <>
          <div className={localClass(styles, 'selected-player')}>
            <span className={localClass(styles, 'selected-shirt')}>
              <Shirt number={slot.number} goalkeeper={slot.role === 'GK'} />
            </span>
            <span>
              <span className={localClass(styles, 'selected-number')}>SHIRT NO. {slot.number}</span>
              <h2>{slot.roleName}</h2>
            </span>
          </div>
          <dl className={localClass(styles, 'player-facts')}>
            <div>
              <dt>Position</dt>
              <dd>{slot.role}</dd>
            </div>
            <div>
              <dt>Nationality</dt>
              <dd>
                <Flag country={player.country} label={player.nationality} />
                {player.nationality}
              </dd>
            </div>
          </dl>
          {status || round.ended ? (
            <div className={localClass(styles, `revealed-answer ${status || 'unattempted'}`)}>
              <span className={localClass(styles, 'answer-status')}>
                <Icon
                  name={status === 'correct' ? 'check' : status === 'missed' ? 'close' : 'info'}
                  size={17}
                />
                {status === 'correct'
                  ? 'You got it'
                  : status === 'missed'
                    ? 'A name to remember'
                    : 'Unattempted'}
              </span>
              <strong>{player.name}</strong>
              {!round.ended && (
                <button
                  className={localClass(styles, 'button secondary wide revealed-next-button')}
                  onClick={nextPlayer}
                >
                  Pick the next player
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className={localClass(styles, 'guess-label')} htmlFor="player-guess">
                Who is this player?
              </label>
              <input
                ref={inputRef}
                id="player-guess"
                className={localClass(styles, 'player-guess')}
                value={guess}
                onChange={(event) => setGuess(event.target.value)}
                placeholder="Enter a player’s name"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={80}
              />
              <p className={localClass(styles, 'input-note')}>
                Surname or full name. Small typos are okay.
              </p>
              <button
                className={localClass(styles, 'button primary wide answer-form-submit')}
                type="submit"
                disabled={!guess.trim()}
              >
                Submit guess
                <span className={localClass(styles, 'enter-key')} aria-hidden="true">
                  ↵
                </span>
              </button>
              <p className={localClass(styles, 'guess-warning')}>
                A wrong answer reveals this player and uses one mistake.
              </p>
            </form>
          )}
        </>
      )}
      <div className={localClass(styles, 'panel-foot')}>
        <Icon name="shield" size={16} />
        <span>Take your time. Every name counts.</span>
      </div>
    </section>
  );
}
