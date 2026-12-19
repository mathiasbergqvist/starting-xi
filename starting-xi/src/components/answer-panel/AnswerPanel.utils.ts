import type { AnswerStatus, Round } from '../../game/quiz';

export function findNextUnresolvedSlot(
  selectedId: Round['selectedId'],
  targetIds: string[],
  answers: Record<string, AnswerStatus>,
): string | undefined {
  const start = targetIds.findIndex((targetId) => targetId === selectedId);
  for (let offset = 1; offset <= targetIds.length; offset++) {
    const targetId = targetIds[(start + offset + targetIds.length) % targetIds.length];
    if (!answers[targetId]) return targetId;
  }
  return undefined;
}
