'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dispatch } from 'react';
import type { PublicTeamQuiz } from '../../data/teams';
import { MAX_MISTAKES, scoreRound } from '../../game/quiz';
import type { Round, RoundAction } from '../../game/quiz';
import { ClubBadge, Icon, PitchLines } from '../visuals';
import { AnswerPanel } from '../answer-panel';
import { LineupInfo } from '../lineup-info';
import { PlayerMarker } from '../player-marker';
import { ResultsCard } from '../results-card';
import { RoundStatus } from '../round-status';
import { TeamTargets } from '../team-targets';

import componentStyles from './GameScreen.module.css';
import sharedStyles from '../../styles/shared.module.css';
import { localClass } from '../../styles/localClass';

const styles = { ...sharedStyles, ...componentStyles };
type GameScreenProps = {
  round: Round;
  team: PublicTeamQuiz;
  dispatch: Dispatch<RoundAction>;
  onHome: () => void;
  onRestart: () => void;
  onRequestRestart: () => void;
};

export function GameScreen({
  round,
  team,
  dispatch,
  onHome,
  onRestart,
  onRequestRestart,
}: GameScreenProps) {
  const score = scoreRound(round);
  const resolved = Object.keys(round.answers).length;
  const targetIds = [
    ...team.lineup.map((target) => target.id),
    ...team.teamTargets.map((target) => target.id),
  ];
  const remainingTargetIds = targetIds.filter((targetId) => !round.answers[targetId]);
  const revealRequestKey = `${round.roundId}:${team.id}:${remainingTargetIds.join(',')}`;
  const revealRequest = useRef('');
  const [revealErrorKey, setRevealErrorKey] = useState('');

  useEffect(() => {
    if (!round.ended) {
      revealRequest.current = '';
      return;
    }
    if (remainingTargetIds.length === 0) return;
    if (revealRequest.current === revealRequestKey) return;
    revealRequest.current = revealRequestKey;
    void fetch(`/api/teams/${encodeURIComponent(team.id)}/reveal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetIds: remainingTargetIds }),
    })
      .then(async (response) => {
        if (!response.ok) throw new Error('Reveal request failed');
        const result: unknown = await response.json();
        if (typeof result !== 'object' || result === null || !('answers' in result))
          throw new Error('Invalid reveal response');
        const answers = result.answers;
        if (
          typeof answers !== 'object' ||
          answers === null ||
          Object.values(answers).some((answer) => typeof answer !== 'string')
        )
          throw new Error('Invalid reveal response');
        dispatch({
          type: 'reveal',
          roundId: round.roundId,
          answers: answers as Record<string, string>,
        });
      })
      .catch(() => setRevealErrorKey(revealRequestKey));
  }, [
    dispatch,
    round.roundId,
    round.ended,
    round.answers,
    remainingTargetIds,
    revealRequestKey,
    team.id,
  ]);

  const liveMessage = round.ended
    ? `Full time. ${score} of ${targetIds.length} correct. ${round.mistakes} missed. ${targetIds.length - resolved} unattempted.${revealErrorKey === revealRequestKey ? ' Some answers could not be loaded.' : ''}`
    : round.feedback
      ? `${round.feedback.kind === 'correct' ? 'Correct' : 'Incorrect'}. ${round.feedback.answerName}. ${MAX_MISTAKES - round.mistakes} mistakes left. Choose another target.`
      : '';

  function selectTarget(targetId: string) {
    dispatch({ type: 'select', targetId });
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
        <span>{team.name}</span>
      </div>
      <div className={localClass(styles, 'game-heading')}>
        <div className={localClass(styles, 'game-team')}>
          <ClubBadge small />
          <div>
            <div className={localClass(styles, 'eyebrow muted game-team-label')}>
              THE STARTING XI + CLUB
            </div>
            <h1>{team.name}</h1>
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
        <section className={localClass(styles, 'pitch-card')} aria-label={`${team.name} formation`}>
          <div className={localClass(styles, 'pitch-toolbar')}>
            <div className={localClass(styles, 'formation-label')}>
              <span className={localClass(styles, 'formation-dots')}>⠿</span>
              <strong>{team.formation}</strong>
              <span>Formation</span>
            </div>
            <div className={localClass(styles, 'score-pill')}>
              <span className={localClass(styles, 'score-dot')} />
              <strong>
                {score} <span>/ {targetIds.length}</span>
              </strong>
              <span>guessed</span>
            </div>
          </div>
          <div className={localClass(styles, 'pitch')}>
            <PitchLines />
            {team.lineup.map((target) => (
              <PlayerMarker key={target.id} slot={target} round={round} onSelect={selectTarget} />
            ))}
          </div>
          <div className={localClass(styles, 'pitch-legend')}>
            <span>
              <i className={localClass(styles, 'legend-correct')} />
              Correct
            </span>
            <span>
              <i className={localClass(styles, 'legend-missed')} />
              Missed
            </span>
            <span className={localClass(styles, 'legend-hint')}>
              {round.ended ? 'Choose a target to review' : 'Choose a target to make your guess'}
            </span>
          </div>
        </section>
        <aside className={localClass(styles, `game-sidebar ${round.ended ? 'finished' : ''}`)}>
          <RoundStatus round={round} resolved={resolved} targetIds={targetIds} />
          <TeamTargets targets={team.teamTargets} round={round} onSelect={selectTarget} />
          {round.ended ? (
            <>
              <ResultsCard round={round} onRestart={onRestart} totalTargets={targetIds.length} />
              {round.selectedId && (
                <AnswerPanel
                  key={round.selectedId}
                  team={team}
                  round={round}
                  dispatch={dispatch}
                  className={localClass(styles, 'answer-card-after-results')}
                />
              )}
            </>
          ) : (
            <AnswerPanel
              key={round.selectedId ?? 'empty'}
              team={team}
              round={round}
              dispatch={dispatch}
            />
          )}
          <LineupInfo
            team={team}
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
