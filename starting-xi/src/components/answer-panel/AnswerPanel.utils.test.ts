import { describe, expect, it } from 'vitest';
import { manchesterUnited as team } from '../../data/teams';
import type { AnswerStatus } from '../../game/quiz';
import { findNextUnresolvedSlot } from './AnswerPanel.utils';

describe('findNextUnresolvedSlot', () => {
  it('should skip resolved positions and wrap to the start of the lineup', () => {
    const answers: Record<string, AnswerStatus> = { gk: 'missed', st: 'correct' };

    expect(findNextUnresolvedSlot('rb', team.lineup, answers)?.id).toBe('lw');
  });

  it('should return undefined when every position is resolved', () => {
    const answers = Object.fromEntries(team.lineup.map((slot) => [slot.id, 'correct'])) as Record<
      string,
      AnswerStatus
    >;

    expect(findNextUnresolvedSlot('cam', team.lineup, answers)).toBeUndefined();
  });
});
