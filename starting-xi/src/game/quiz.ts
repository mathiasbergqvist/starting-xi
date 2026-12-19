export const MAX_MISTAKES = 3;
export type AnswerStatus = 'correct' | 'missed';

export interface Round {
  selectedId: string | null;
  answers: Record<string, AnswerStatus>;
  revealedAnswers: Record<string, string>;
  mistakes: number;
  ended: boolean;
  endReason: 'completed' | 'mistakes' | null;
  feedback: { kind: AnswerStatus; targetId: string; answerName: string } | null;
}

export type RoundAction =
  | { type: 'select'; targetId: string }
  | { type: 'resolve'; targetId: string; correct: boolean; answerName: string }
  | { type: 'reveal'; answers: Record<string, string> }
  | { type: 'restart' };

export function createRound(): Round {
  return {
    selectedId: null,
    answers: {},
    revealedAnswers: {},
    mistakes: 0,
    ended: false,
    endReason: null,
    feedback: null,
  };
}

export function reduceRound(
  state: Round,
  action: RoundAction,
  targetIds: readonly string[],
): Round {
  if (action.type === 'restart') return createRound();
  if (action.type === 'reveal') {
    return { ...state, revealedAnswers: { ...state.revealedAnswers, ...action.answers } };
  }
  if (action.type === 'select') {
    if (!targetIds.includes(action.targetId)) return state;
    return { ...state, selectedId: action.targetId, feedback: null };
  }
  if (
    state.ended ||
    !state.selectedId ||
    action.targetId !== state.selectedId ||
    state.answers[action.targetId]
  )
    return state;

  const kind: AnswerStatus = action.correct ? 'correct' : 'missed';
  const answers = { ...state.answers, [action.targetId]: kind };
  const revealedAnswers = { ...state.revealedAnswers, [action.targetId]: action.answerName };
  const mistakes = state.mistakes + (action.correct ? 0 : 1);
  const exhausted = mistakes >= MAX_MISTAKES;
  const completed = Object.keys(answers).length === targetIds.length;
  return {
    ...state,
    answers,
    revealedAnswers,
    mistakes,
    ended: exhausted || completed,
    endReason: exhausted ? 'mistakes' : completed ? 'completed' : null,
    feedback: { kind, targetId: action.targetId, answerName: action.answerName },
  };
}

export function scoreRound(state: Round): number {
  return Object.values(state.answers).filter((status) => status === 'correct').length;
}
