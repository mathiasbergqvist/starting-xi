import { useEffect, useId, useReducer, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ClubBadge, Flag, Icon, PitchLines, Shirt } from './components/Visuals';
import { getPlayer, manchesterUnited as team } from './data/teams';
import type { LineupSlot } from './data/teams';
import { createRound, MAX_MISTAKES, reduceRound, scoreRound } from './game/quiz';
import type { Round, RoundAction } from './game/quiz';

const reviewedDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(`${team.reviewedAt}T12:00:00Z`));

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  useEffect(() => {
    const dialog = ref.current;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) onClose();
    };
    dialog?.addEventListener('click', closeOnBackdrop);
    return () => dialog?.removeEventListener('click', closeOnBackdrop);
  }, [onClose]);
  return (
    <dialog ref={ref} className="modal" aria-labelledby={titleId} onCancel={onClose}>
      <div className="modal-top">
        <h2 id={titleId}>{title}</h2>
        <button className="icon-button" aria-label="Close dialog" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Rules() {
  return (
    <div className="rules-content">
      <p>One club. Eleven players. Three mistakes. How well do you know your football?</p>
      <ol>
        <li>
          <strong>Pick a shirt.</strong> Position, shirt number and nationality are your clues.
        </li>
        <li>
          <strong>Name the player.</strong> A surname or full name works. Small typos and missing
          accents are fine.
        </li>
        <li>
          <strong>Make it count.</strong> A wrong guess reveals and locks that player. Your third
          mistake ends the round.
        </li>
      </ol>
      <div className="note">
        <Icon name="info" />
        <p>
          Names of four letters or fewer need exact spelling. Longer names allow one typo, or two
          for names of nine letters or more. Incomplete names don’t count. There’s no timer.
        </p>
      </div>
    </div>
  );
}

function MiniPitch() {
  const markers = [
    [50, 15],
    [22, 36],
    [50, 36],
    [78, 36],
    [37, 56],
    [63, 56],
    [17, 76],
    [39, 76],
    [61, 76],
    [83, 76],
    [50, 93],
  ];
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="mini-pitch">
        <PitchLines />
        {markers.map(([x, y], index) => (
          <div className="mini-player" key={index} style={{ left: `${x}%`, top: `${y}%` }}>
            <Shirt ghost={index !== 2 && index !== 5} number={index === 2 ? 11 : undefined} />
          </div>
        ))}
      </div>
      <div className="floating-tag">
        <span className="tag-check">
          <Icon name="check" size={15} />
        </span>{' '}
        Football knowledge. Put to the test.
      </div>
    </div>
  );
}

function Selection({ onPlay, inProgress }: { onPlay: () => void; inProgress: boolean }) {
  return (
    <main className="selection page-width">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-pitch" /> THE STARTING ELEVEN QUIZ
          </div>
          <h1>
            Know the club.
            <br />
            Name the <span>eleven.</span>
          </h1>
          <p>
            A shirt number. A nationality. A spot on the pitch.
            <br className="desktop-break" /> Can you put a name to every player?
          </p>
          <div className="hero-meta">
            <span>
              <Icon name="target" size={17} /> 11 players to name
            </span>
            <span>
              <Icon name="shield" size={17} /> 3 mistakes to spare
            </span>
          </div>
        </div>
        <MiniPitch />
      </section>
      <section className="clubs-section" aria-labelledby="clubs-heading">
        <div className="section-title">
          <div>
            <span className="eyebrow muted">THE TEAMS</span>
            <h2 id="clubs-heading">Pick your club.</h2>
          </div>
          <span className="collection-label">The collection starts here</span>
        </div>
        <button className="team-card" onClick={onPlay}>
          <div className="team-art">
            <div className="art-ring one" />
            <div className="art-ring two" />
            <ClubBadge />
            <span className="team-art-label">MANCHESTER • EST. 1878</span>
          </div>
          <div className="team-card-content">
            <div className="team-card-top">
              <span className="league-pill">PREMIER LEAGUE</span>
              <span className="card-country">
                <Flag country="GB-ENG" label="England" /> England
              </span>
            </div>
            <h3>Manchester United</h3>
            <p>
              The strongest XI. Everyone fit.
              <br />
              Eleven names between you and a perfect round.
            </p>
            <div className="team-card-bottom">
              <span className="team-details">
                {team.formation}
                <span>·</span>11 players
              </span>
              <span className="button primary">
                {inProgress ? 'Continue round' : 'Play this team'}
                <span className="play-triangle" />
              </span>
            </div>
          </div>
        </button>
      </section>
      <section className="how-strip" aria-label="How the quiz works">
        <div className="how-title">
          <Icon name="help" size={22} />
          <strong>A little match prep</strong>
        </div>
        <p>
          Click a shirt. Guess the player. <strong>Three wrong answers and it’s full time.</strong>
        </p>
        <span className="no-timer">No timer. Trust your football brain.</span>
      </section>
    </main>
  );
}

function PlayerMarker({
  slot,
  round,
  onSelect,
}: {
  slot: LineupSlot;
  round: Round;
  onSelect: (id: string) => void;
}) {
  const player = getPlayer(team, slot);
  const status = round.answers[slot.id];
  const revealed = Boolean(status) || round.ended;
  const selected = round.selectedId === slot.id;
  const finalStatus = status || (round.ended ? 'unattempted' : 'hidden');
  return (
    <button
      className={`player-marker ${selected ? 'selected' : ''} ${finalStatus}`}
      style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
      onClick={() => onSelect(slot.id)}
      aria-pressed={selected}
      aria-label={`${slot.roleName}, number ${slot.number}, ${player.nationality}${revealed ? `, ${player.name}, ${finalStatus}` : ', not guessed'}`}
    >
      <span className="shirt-wrap">
        <Shirt number={slot.number} goalkeeper={slot.role === 'GK'} />
        {status && (
          <span className={`marker-state ${status}`}>
            <Icon name={status === 'correct' ? 'check' : 'close'} size={12} />
          </span>
        )}
      </span>
      <span className="marker-name">
        {revealed ? (
          player.shortName
        ) : (
          <span className="hidden-name" aria-hidden="true">
            ? ? ?
          </span>
        )}
      </span>
      <span className="marker-clues">
        <strong>{slot.role}</strong>
        <Flag country={player.country} label={player.nationality} />
      </span>
    </button>
  );
}

function Mistakes({ mistakes }: { mistakes: number }) {
  const remaining = MAX_MISTAKES - mistakes;
  return (
    <div className="mistakes" aria-label={`${remaining} mistakes remaining`}>
      <div className="life-icons" aria-hidden="true">
        {Array.from({ length: MAX_MISTAKES }, (_, index) => (
          <span key={index} className={`life ${index < remaining ? 'available' : 'used'}`}>
            <Icon name="close" size={16} />
          </span>
        ))}
      </div>
      <span>
        <strong>{remaining}</strong> {remaining === 1 ? 'mistake' : 'mistakes'} left
      </span>
    </div>
  );
}

function AnswerPanel({
  round,
  dispatch,
}: {
  round: Round;
  dispatch: (action: RoundAction) => void;
}) {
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
    const start = team.lineup.findIndex((item) => item.id === round.selectedId);
    const ordered = [...team.lineup.slice(start + 1), ...team.lineup.slice(0, start + 1)];
    const next = ordered.find((item) => !round.answers[item.id]);
    if (next) dispatch({ type: 'select', slotId: next.id });
  }

  return (
    <section
      id="answer-panel"
      className={`answer-card ${slot ? 'has-selection' : ''}`}
      aria-label="Your guess"
    >
      <div className="answer-eyebrow">
        <span className="eyebrow muted">YOUR NEXT NAME</span>
        <span className="keyboard-key">XI</span>
      </div>
      {!slot || !player ? (
        <div className="empty-selection">
          <div className="empty-shirt">
            <Shirt number={11} ghost />
          </div>
          <h2>Who’s in your XI?</h2>
          <p>
            Pick a shirt on the pitch.
            <br />
            We’ll give you the clues.
          </p>
          <span className="selection-prompt">
            <span className="mini-cursor">↖</span> Select any player to start
          </span>
        </div>
      ) : (
        <>
          <div className="selected-player">
            <span className="selected-shirt">
              <Shirt number={slot.number} goalkeeper={slot.role === 'GK'} />
            </span>
            <span>
              <span className="selected-number">SHIRT NO. {slot.number}</span>
              <h2>{slot.roleName}</h2>
            </span>
          </div>
          <dl className="player-facts">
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
            <div className={`revealed-answer ${status || 'unattempted'}`}>
              <span className="answer-status">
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
                <button className="button secondary wide" onClick={nextPlayer}>
                  Pick the next player
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className="guess-label" htmlFor="player-guess">
                Who is this player?
              </label>
              <input
                ref={inputRef}
                id="player-guess"
                value={guess}
                onChange={(event) => setGuess(event.target.value)}
                placeholder="Enter a player’s name"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="words"
                spellCheck={false}
                maxLength={80}
              />
              <p className="input-note">Surname or full name. Small typos are okay.</p>
              <button className="button primary wide" type="submit" disabled={!guess.trim()}>
                Submit guess
                <span className="enter-key" aria-hidden="true">
                  ↵
                </span>
              </button>
              <p className="guess-warning">
                A wrong answer reveals this player and uses one mistake.
              </p>
            </form>
          )}
        </>
      )}
      <div className="panel-foot">
        <Icon name="shield" size={16} />
        <span>Take your time. Every name counts.</span>
      </div>
    </section>
  );
}

function Results({ round, onRestart }: { round: Round; onRestart: () => void }) {
  const score = scoreRound(round);
  const unattempted = team.lineup.length - Object.keys(round.answers).length;
  return (
    <section className="results-card" aria-labelledby="results-heading">
      <div className={`result-emblem ${score === 11 ? 'perfect' : ''}`}>
        <Icon name="trophy" size={30} />
      </div>
      <span className="eyebrow muted">{score === 11 ? 'A PERFECT ELEVEN' : 'FULL TIME'}</span>
      <h2 id="results-heading">
        {score === 11
          ? 'You know your United.'
          : score >= 8
            ? 'You know your football.'
            : score >= 4
              ? 'A solid starting point.'
              : 'There’s always next match.'}
      </h2>
      <div className="final-score">
        {score}
        <span>/ 11</span>
      </div>
      <p>
        {round.endReason === 'mistakes'
          ? 'Three mistakes. The final whistle.'
          : 'Every position resolved.'}
        <br />
        Your full lineup is on the pitch.
      </p>
      <div className="result-stats">
        <span>
          <strong>{score}</strong>Correct
        </span>
        <span>
          <strong>{round.mistakes}</strong>Missed
        </span>
        <span>
          <strong>{unattempted}</strong>Unattempted
        </span>
      </div>
      <button className="button primary wide" onClick={onRestart}>
        <Icon name="restart" size={17} /> Play again
      </button>
    </section>
  );
}

function LineupInfo() {
  return (
    <details className="lineup-info">
      <summary>
        <span>
          <Icon name="info" size={16} /> About this lineup
        </span>
        <span className="details-plus">+</span>
      </summary>
      <p>{team.selectionNote}</p>
      <p className="reviewed">Reviewed {reviewedDate} · 2026/27 squad</p>
      <div className="source-links">
        {team.sources.map((source) => (
          <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
            {source.label}
          </a>
        ))}
      </div>
    </details>
  );
}

export default function App() {
  const [screen, setScreen] = useState<'selection' | 'game'>('selection');
  const [dialog, setDialog] = useState<'rules' | 'restart' | null>(null);
  const [round, dispatch] = useReducer(
    (state: Round, action: RoundAction) => reduceRound(team, state, action),
    undefined,
    createRound,
  );
  const score = scoreRound(round);
  const resolved = Object.keys(round.answers).length;
  const feedbackSlot = round.feedback
    ? team.lineup.find((slot) => slot.id === round.feedback?.slotId)
    : null;
  const feedbackName = feedbackSlot ? getPlayer(team, feedbackSlot).name : '';
  const liveMessage = round.ended
    ? `Full time. ${score} of eleven correct. ${round.mistakes} missed. ${11 - resolved} unattempted.`
    : round.feedback
      ? `${round.feedback.kind === 'correct' ? 'Correct' : 'Incorrect'}. ${feedbackName}. ${MAX_MISTAKES - round.mistakes} mistakes left. Choose another position.`
      : '';

  function restart() {
    dispatch({ type: 'restart' });
    setDialog(null);
  }
  function goHome() {
    setScreen('selection');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function play() {
    if (round.ended) dispatch({ type: 'restart' });
    setScreen('game');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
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
    <>
      <header className="site-header">
        <div className="header-inner page-width">
          <button className="brand" onClick={goHome} aria-label="Starting XI home">
            <span className="brand-mark">
              <span />
              <span />
              <span />
            </span>
            <span>
              STARTING<span className="brand-xi">XI</span>
              <small>THE LINEUP QUIZ</small>
            </span>
          </button>
          <button className="how-button" onClick={() => setDialog('rules')}>
            <Icon name="help" size={18} /> How to play
          </button>
        </div>
      </header>
      {screen === 'selection' ? (
        <Selection onPlay={play} inProgress={resolved > 0 && !round.ended} />
      ) : (
        <main className="game page-width">
          <div className="game-breadcrumb">
            <button onClick={goHome}>
              <Icon name="chevron" size={16} /> All teams
            </button>
            <span>/</span>
            <span>Manchester United</span>
          </div>
          <div className="game-heading">
            <div className="game-team">
              <ClubBadge small />
              <div>
                <div className="eyebrow muted">THE STARTING ELEVEN</div>
                <h1>Manchester United</h1>
                <p>
                  Curated strongest XI <span>·</span> Everyone fit
                </p>
              </div>
            </div>
            <button
              className="restart-button"
              onClick={() => (resolved > 0 && !round.ended ? setDialog('restart') : restart())}
            >
              <Icon name="restart" size={17} /> Restart<span className="desktop-only"> round</span>
            </button>
          </div>
          <div className="game-layout">
            <section className="pitch-card" aria-label="Manchester United formation">
              <div className="pitch-toolbar">
                <div className="formation-label">
                  <span className="formation-dots">⠿</span>
                  <strong>{team.formation}</strong>
                  <span>Formation</span>
                </div>
                <div className="score-pill">
                  <span className="score-dot" />
                  <strong>
                    {score} <span>/ 11</span>
                  </strong>
                  <span>guessed</span>
                </div>
              </div>
              <div className="pitch">
                <PitchLines />
                {team.lineup.map((slot) => (
                  <PlayerMarker key={slot.id} slot={slot} round={round} onSelect={selectPlayer} />
                ))}
              </div>
              <div className="pitch-legend">
                <span>
                  <i className="legend-correct" />
                  Guessed
                </span>
                <span>
                  <i className="legend-missed" />
                  Missed
                </span>
                <span className="legend-hint">
                  {round.ended ? 'Click a shirt to review' : 'Click a shirt to make your guess'}
                </span>
              </div>
            </section>
            <aside className="game-sidebar">
              <div className="round-status">
                <span className="eyebrow muted">
                  {round.ended ? 'ROUND FINISHED' : 'YOUR ROUND'}
                </span>
                <Mistakes mistakes={round.mistakes} />
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label="Positions resolved"
                  aria-valuemin={0}
                  aria-valuemax={11}
                  aria-valuenow={resolved}
                >
                  {team.lineup.map((slot) => (
                    <span key={slot.id} className={round.answers[slot.id] || ''} />
                  ))}
                </div>
                <div className="progress-caption">
                  <span>{resolved} of 11 positions resolved</span>
                  <span>{round.ended ? 'Full time' : 'No timer'}</span>
                </div>
              </div>
              {round.ended ? (
                <>
                  <Results round={round} onRestart={restart} />
                  {round.selectedId && (
                    <AnswerPanel key={round.selectedId} round={round} dispatch={dispatch} />
                  )}
                </>
              ) : (
                <AnswerPanel key={round.selectedId ?? 'empty'} round={round} dispatch={dispatch} />
              )}
              <LineupInfo />
            </aside>
          </div>
          <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {liveMessage}
          </p>
        </main>
      )}
      <footer className="site-footer page-width">
        <span className="footer-brand">
          STARTING XI<span>Built for the love of the game.</span>
        </span>
        <span>An independent football quiz.</span>
      </footer>
      {dialog === 'rules' && (
        <Modal title="A little match prep" onClose={() => setDialog(null)}>
          <Rules />
          <button className="button primary wide" onClick={() => setDialog(null)}>
            Got it. Let’s play.
          </button>
        </Modal>
      )}
      {dialog === 'restart' && (
        <Modal title="Start a fresh round?" onClose={() => setDialog(null)}>
          <p className="modal-copy">
            Your current score will reset and all eleven names will be hidden again.
          </p>
          <div className="modal-actions">
            <button className="button secondary" onClick={() => setDialog(null)}>
              Keep playing
            </button>
            <button className="button primary" onClick={restart}>
              Restart round
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
