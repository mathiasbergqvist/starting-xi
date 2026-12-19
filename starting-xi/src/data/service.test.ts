import { describe, expect, it, vi } from 'vitest';
vi.mock('server-only', () => ({}));

import { checkGuess, getPublicTeamById, revealAnswers } from './service';

describe('team data service', () => {
  it('should return public clues without player, manager or stadium answers', () => {
    const team = getPublicTeamById('manchester-united');
    const publicJson = JSON.stringify(team);

    expect(team?.lineup).toHaveLength(11);
    expect(team?.teamTargets.map((target) => target.id)).toEqual(['manager', 'stadium']);
    expect(publicJson).not.toContain('Senne Lammens');
    expect(publicJson).not.toContain('Mauricio Pochettino');
    expect(publicJson).not.toContain('Old Trafford');
  });

  it('should validate player, manager and stadium guesses from server records', () => {
    expect(checkGuess('manchester-united', 'st', 'Sesko')).toEqual({
      correct: true,
      answerName: 'Benjamin Šeško',
    });
    expect(checkGuess('manchester-united', 'manager', 'Pochettino')?.correct).toBe(true);
    expect(checkGuess('manchester-united', 'stadium', 'Old Trafford')?.correct).toBe(true);
    expect(checkGuess('manchester-united', 'unknown', 'answer')).toBeNull();
    expect(checkGuess('unknown-team', 'st', 'Sesko')).toBeNull();
  });

  it('should reveal requested answers for final review', () => {
    expect(revealAnswers('manchester-united', ['manager', 'stadium', 'unknown'])).toEqual({
      manager: 'Mauricio Pochettino',
      stadium: 'Old Trafford',
    });
  });
});
