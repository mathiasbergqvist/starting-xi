import { describe, expect, it } from 'vitest';
import { manchesterUnited as team } from '../../data/teams';
import type { AnswerStatus } from '../../game/quiz';
import { findNextUnresolvedSlot } from './AnswerPanel.utils';

describe('findNextUnresolvedSlot', () => {
  it('should skip resolved positions and wrap to the start of the lineup', () => {
    const answers: Record<string, AnswerStatus> = { gk: 'missed', st: 'correct' };
    const targetIds = team.lineup.map((slot) => slot.id);

    expect(findNextUnresolvedSlot('rb', targetIds, answers)).toBe('lw');
  });

  it('should return undefined when every position is resolved', () => {
    const targetIds = team.lineup.map((slot) => slot.id);
    const answers = Object.fromEntries(
      targetIds.map((targetId) => [targetId, 'correct']),
    ) as Record<string, AnswerStatus>;

    expect(findNextUnresolvedSlot('cam', targetIds, answers)).toBeUndefined();
  });
});
