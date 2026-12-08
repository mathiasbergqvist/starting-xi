import { getPlayer } from '../data/teams';
import type { TeamQuiz } from '../data/teams';
import { matchesPlayer, normalizeName } from './matching';

export const MAX_MISTAKES = 3;
export type AnswerStatus = 'correct' | 'missed';
export interface Round {
  selectedId: string | null;
  answers: Record<string, AnswerStatus>;
  mistakes: number;
  ended: boolean;
  endReason: 'completed' | 'mistakes' | null;
  feedback: { kind: 'correct' | 'missed'; slotId: string } | null;
}
export type RoundAction =
  { type: 'select'; slotId: string } | { type: 'guess'; value: string } | { type: 'restart' };

export function createRound(): Round {
  return {
    selectedId: null,
    answers: {},
    mistakes: 0,
    ended: false,
    endReason: null,
    feedback: null,
  };
}

export function reduceRound(team: TeamQuiz, state: Round, action: RoundAction): Round {
  if (action.type === 'restart') return createRound();
  if (action.type === 'select') {
    if (!team.lineup.some((slot) => slot.id === action.slotId)) return state;
    return { ...state, selectedId: action.slotId, feedback: null };
  }
  if (
    state.ended ||
    !state.selectedId ||
    state.answers[state.selectedId] ||
    !normalizeName(action.value)
  )
    return state;
  const slot = team.lineup.find((item) => item.id === state.selectedId);
  if (!slot) return state;
  const correct = matchesPlayer(action.value, getPlayer(team, slot), team.players);
  const kind: AnswerStatus = correct ? 'correct' : 'missed';
  const answers = { ...state.answers, [slot.id]: kind };
  const mistakes = state.mistakes + (correct ? 0 : 1);
  const exhausted = mistakes >= MAX_MISTAKES;
  const completed = Object.keys(answers).length === team.lineup.length;
  return {
    ...state,
    answers,
    mistakes,
    ended: exhausted || completed,
    endReason: exhausted ? 'mistakes' : completed ? 'completed' : null,
    feedback: { kind, slotId: slot.id },
  };
}

export function scoreRound(state: Round): number {
  return Object.values(state.answers).filter((status) => status === 'correct').length;
}
