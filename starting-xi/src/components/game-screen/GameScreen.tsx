import type { Dispatch } from 'react';
import { getPlayer, manchesterUnited as team } from '../../data/teams';
import { MAX_MISTAKES, scoreRound } from '../../game/quiz';
import type { Round, RoundAction } from '../../game/quiz';
import { ClubBadge, Icon, PitchLines } from '../visuals';
import { AnswerPanel } from '../answer-panel';
import { LineupInfo } from '../lineup-info';
import { PlayerMarker } from '../player-marker';
import { ResultsCard } from '../results-card';
import { RoundStatus } from '../round-status';

import componentStyles from './GameScreen.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type GameScreenProps = {
  round: Round;
  dispatch: Dispatch<RoundAction>;
  onHome: () => void;
  onRestart: () => void;
  onRequestRestart: () => void;
};

export function GameScreen({
  round,
  dispatch,
  onHome,
  onRestart,
  onRequestRestart,
}: GameScreenProps) {
  const score = scoreRound(round);
  const resolved = Object.keys(round.answers).length;
  const feedbackSlot = round.feedback
    ? team.lineup.find((slot) => slot.id === round.feedback?.slotId)
    : null;
  const feedbackName = feedbackSlot ? getPlayer(team, feedbackSlot).name : '';
  const liveMessage = round.ended
    ? `Full time. ${score} of eleven correct. ${round.mistakes} missed. ${team.lineup.length - resolved} unattempted.`
    : round.feedback
      ? `${round.feedback.kind === 'correct' ? 'Correct' : 'Incorrect'}. ${feedbackName}. ${MAX_MISTAKES - round.mistakes} mistakes left. Choose another position.`
      : '';

  function selectPlayer(slotId: string) {
    dispatch({ type: 'select', slotId });
    if (window.matchMedia('(max-width: 520px)').matches) {
      requestAnimationFrame(() =>
        document.getElementById('answer-panel')?.scrollIntoView({
          block: 'center',
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        }),
      );
    }
  }

  return (
    <main className={localClass(styles, 'game page-width')}>
      <div className={localClass(styles, 'game-breadcrumb')}>
        <button onClick={onHome}>
          <Icon name="chevron" size={16} /> All teams
        </button>
        <span>/</span>
        <span>Manchester United</span>
      </div>
      <div className={localClass(styles, 'game-heading')}>
        <div className={localClass(styles, 'game-team')}>
          <ClubBadge small />
          <div>
            <div className={localClass(styles, 'eyebrow muted game-team-label')}>
              THE STARTING ELEVEN
            </div>
            <h1>Manchester United</h1>
            <p>
              Curated strongest XI <span>·</span> Everyone fit
            </p>
          </div>
        </div>
        <button className={localClass(styles, 'restart-button')} onClick={onRequestRestart}>
          <Icon name="restart" size={17} /> Restart
          <span className={localClass(styles, 'desktop-only')}> round</span>
        </button>
      </div>
      <div className={localClass(styles, 'game-layout')}>
        <section
          className={localClass(styles, 'pitch-card')}
          aria-label="Manchester United formation"
        >
          <div className={localClass(styles, 'pitch-toolbar')}>
            <div className={localClass(styles, 'formation-label')}>
              <span className={localClass(styles, 'formation-dots')}>⠿</span>
              <strong>{team.formation}</strong>
              <span>Formation</span>
            </div>
            <div className={localClass(styles, 'score-pill')}>
              <span className={localClass(styles, 'score-dot')} />
              <strong>
                {score} <span>/ {team.lineup.length}</span>
              </strong>
              <span>guessed</span>
            </div>
          </div>
          <div className={localClass(styles, 'pitch')}>
            <PitchLines />
            {team.lineup.map((slot) => (
              <PlayerMarker key={slot.id} slot={slot} round={round} onSelect={selectPlayer} />
            ))}
          </div>
          <div className={localClass(styles, 'pitch-legend')}>
            <span>
              <i className={localClass(styles, 'legend-correct')} />
              Guessed
            </span>
            <span>
              <i className={localClass(styles, 'legend-missed')} />
              Missed
            </span>
            <span className={localClass(styles, 'legend-hint')}>
              {round.ended ? 'Click a shirt to review' : 'Click a shirt to make your guess'}
            </span>
          </div>
        </section>
        <aside className={localClass(styles, `game-sidebar ${round.ended ? 'finished' : ''}`)}>
          <RoundStatus round={round} resolved={resolved} />
          {round.ended ? (
            <>
              <ResultsCard round={round} onRestart={onRestart} />
              {round.selectedId && (
                <AnswerPanel
                  key={round.selectedId}
                  round={round}
                  dispatch={dispatch}
                  className={localClass(styles, 'answer-card-after-results')}
                />
              )}
            </>
          ) : (
            <AnswerPanel key={round.selectedId ?? 'empty'} round={round} dispatch={dispatch} />
          )}
          <LineupInfo
            className={round.ended ? localClass(styles, 'lineup-info-after-results') : undefined}
          />
        </aside>
      </div>
      <p
        className={localClass(styles, 'sr-only')}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {liveMessage}
      </p>
    </main>
  );
}
