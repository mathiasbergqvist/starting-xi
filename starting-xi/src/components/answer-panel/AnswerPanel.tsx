'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { PublicTeamQuiz } from '../../data/teams';
import { findNextUnresolvedSlot } from './AnswerPanel.utils';
import type { Round, RoundAction } from '../../game/quiz';
import { Flag, Icon, Shirt } from '../visuals';

import componentStyles from './AnswerPanel.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type AnswerPanelProps = {
  team: PublicTeamQuiz;
  round: Round;
  dispatch: (action: RoundAction) => void;
  className?: string;
};

export function AnswerPanel({ team, round, dispatch, className }: AnswerPanelProps) {
  const [guess, setGuess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const slot = team.lineup.find((item) => item.id === round.selectedId);
  const teamTarget = team.teamTargets.find((item) => item.id === round.selectedId);
  const targetId = slot?.id ?? teamTarget?.id ?? null;
  const status = targetId ? round.answers[targetId] : null;
  const answerName = targetId ? round.revealedAnswers[targetId] : '';
  const label = slot ? 'player' : teamTarget?.kind;
  const question = slot ? 'Who is this player?' : (teamTarget?.prompt ?? 'Choose a quiz target.');

  useEffect(() => {
    if (targetId && !status && !round.ended) inputRef.current?.focus({ preventScroll: true });
  }, [targetId, status, round.ended]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!targetId || submitting || !/[a-z]/.test(guess.normalize('NFD').toLowerCase())) return;
    setSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch(`/api/teams/${encodeURIComponent(team.id)}/guess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetId, guess }),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        typeof result !== 'object' ||
        result === null ||
        !('correct' in result) ||
        typeof result.correct !== 'boolean' ||
        !('answerName' in result) ||
        typeof result.answerName !== 'string'
      ) {
        throw new Error('Your guess could not be checked. Please try again.');
      }
      dispatch({
        type: 'resolve',
        roundId: round.roundId,
        targetId,
        correct: result.correct,
        answerName: result.answerName,
      });
      setGuess('');
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Your guess could not be checked.');
    } finally {
      setSubmitting(false);
    }
  }

  function nextTarget() {
    const targets = [...team.lineup, ...team.teamTargets];
    const next = findNextUnresolvedSlot(
      targetId,
      targets.map((target) => target.id),
      round.answers,
    );
    if (next) dispatch({ type: 'select', targetId: next });
  }

  return (
    <section
      id="answer-panel"
      className={`${localClass(styles, `answer-card ${targetId ? 'has-selection' : ''}`)} ${className ?? ''}`}
      aria-label="Your guess"
    >
      <div className={localClass(styles, 'answer-eyebrow')}>
        <span className={localClass(styles, 'eyebrow muted answer-eyebrow-label')}>
          YOUR NEXT ANSWER
        </span>
        <span className={localClass(styles, 'keyboard-key')}>XI</span>
      </div>
      {!targetId ? (
        <div className={localClass(styles, 'empty-selection')}>
          <div className={localClass(styles, 'empty-shirt')}>
            <Shirt number={11} ghost />
          </div>
          <h2>Who’s in your XI?</h2>
          <p>
            Pick a shirt or a club target.
            <br />
            We’ll give you the clues.
          </p>
          <span className={localClass(styles, 'selection-prompt')}>
            <span className={localClass(styles, 'mini-cursor')}>↖</span> Select a player, manager or
            stadium
          </span>
        </div>
      ) : (
        <>
          <div className={localClass(styles, 'selected-player')}>
            <span className={localClass(styles, 'selected-shirt')}>
              <Shirt number={slot?.number} goalkeeper={slot?.role === 'GK'} ghost={!slot} />
            </span>
            <span>
              <span className={localClass(styles, 'selected-number')}>
                {slot ? `SHIRT NO. ${slot.number}` : teamTarget?.label.toUpperCase()}
              </span>
              <h2>{slot?.roleName ?? teamTarget?.label}</h2>
            </span>
          </div>
          {slot ? (
            <dl className={localClass(styles, 'player-facts')}>
              <div>
                <dt>Position</dt>
                <dd>{slot.role}</dd>
              </div>
              <div>
                <dt>Nationality</dt>
                <dd>
                  <Flag country={slot.country} label={slot.nationality} />
                  {slot.nationality}
                </dd>
              </div>
            </dl>
          ) : (
            <p className={localClass(styles, 'input-note')}>{question}</p>
          )}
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
              <strong>{answerName || 'Answer unavailable'}</strong>
              {!round.ended && (
                <button
                  className={localClass(styles, 'button secondary wide revealed-next-button')}
                  onClick={nextTarget}
                >
                  Pick another target
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className={localClass(styles, 'guess-label')} htmlFor="target-guess">
                {question}
              </label>
              <input
                ref={inputRef}
                id="target-guess"
                className={localClass(styles, 'player-guess')}
                value={guess}
                onChange={(event) => setGuess(event.target.value)}
                placeholder={`Enter ${label === 'stadium' ? 'a stadium' : 'a name'}`}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={80}
                disabled={submitting}
                aria-describedby={submitError ? 'guess-error' : undefined}
              />
              <p className={localClass(styles, 'input-note')}>
                {label === 'player'
                  ? 'Surname or full name. Small typos are okay.'
                  : 'Small typos are okay.'}
              </p>
              {submitError && (
                <p id="guess-error" role="alert" className={localClass(styles, 'guess-warning')}>
                  {submitError}
                </p>
              )}
              <button
                className={localClass(styles, 'button primary wide answer-form-submit')}
                type="submit"
                disabled={!guess.trim() || submitting}
              >
                {submitting ? 'Checking…' : 'Submit guess'}
                <span className={localClass(styles, 'enter-key')} aria-hidden="true">
                  ↵
                </span>
              </button>
              <p className={localClass(styles, 'guess-warning')}>
                A wrong answer reveals this target and uses one mistake.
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
