import type { AnswerStatus, Round } from '../../game/quiz';
import type { LineupSlot } from '../../data/teams';

export function findNextUnresolvedSlot(
  selectedId: Round['selectedId'],
  lineup: LineupSlot[],
  answers: Record<string, AnswerStatus>,
): LineupSlot | undefined {
  const start = lineup.findIndex((slot) => slot.id === selectedId);
  const ordered = [...lineup.slice(start + 1), ...lineup.slice(0, start + 1)];
  return ordered.find((slot) => !answers[slot.id]);
}
