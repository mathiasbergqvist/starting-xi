'use client';

import { useReducer, useState } from 'react';
import type { PublicTeamQuiz } from '../../data/teams';
import { createRound, reduceRound } from '../../game/quiz';
import type { Round, RoundAction } from '../../game/quiz';
import { GameScreen } from '../game-screen';
import { AppShell } from '../app-shell';
import { RestartDialog } from '../restart-dialog';
import { RulesDialog } from '../rules-dialog';
import { SelectionScreen } from '../selection-screen';
import componentStyles from './App.module.css';
import { localClass } from '../../styles/localClass';

export default function App({ team }: { team: PublicTeamQuiz }) {
  const [screen, setScreen] = useState<'selection' | 'game'>('selection');
  const [dialog, setDialog] = useState<'rules' | 'restart' | null>(null);
  const [round, dispatch] = useReducer(
    (state: Round, action: RoundAction) =>
      reduceRound(state, action, [
        ...team.lineup.map((target) => target.id),
        ...team.teamTargets.map((target) => target.id),
      ]),
    undefined,
    createRound,
  );
  const resolved = Object.keys(round.answers).length;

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

  function requestRestart() {
    if (resolved > 0 && !round.ended) setDialog('restart');
    else restart();
  }

  return (
    <div className={localClass(componentStyles, 'app')}>
      <AppShell onHome={goHome} onShowRules={() => setDialog('rules')}>
        {screen === 'selection' ? (
          <SelectionScreen team={team} onPlay={play} inProgress={resolved > 0 && !round.ended} />
        ) : (
          <GameScreen
            round={round}
            team={team}
            dispatch={dispatch}
            onHome={goHome}
            onRestart={restart}
            onRequestRestart={requestRestart}
          />
        )}
      </AppShell>
      {dialog === 'rules' && <RulesDialog onClose={() => setDialog(null)} />}
      {dialog === 'restart' && (
        <RestartDialog onClose={() => setDialog(null)} onRestart={restart} />
      )}
    </div>
  );
}
