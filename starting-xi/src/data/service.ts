import 'server-only';

import { getPlayer, teams, toPublicTeam } from './teams';
import type { AnswerRecord, TeamQuiz } from './teams';
import { matchesAcceptedName, matchesPlayer } from '../game/matching';

export function getPublicTeamById(id: string) {
  const team = teams.find((candidate) => candidate.id === id);
  return team ? toPublicTeam(team) : null;
}

function getTeamById(id: string): TeamQuiz | undefined {
  return teams.find((team) => team.id === id);
}

export type GuessCheck = { correct: boolean; answerName: string };

export function checkGuess(teamId: string, targetId: string, guess: string): GuessCheck | null {
  const team = getTeamById(teamId);
  if (!team) return null;

  const slot = team.lineup.find((candidate) => candidate.id === targetId);
  if (slot) {
    const player = getPlayer(team, slot);
    return {
      correct: matchesPlayer(guess, player, team.players),
      answerName: player.name,
    };
  }

  const record: AnswerRecord | undefined =
    targetId === 'manager' ? team.manager : targetId === 'stadium' ? team.stadium : undefined;
  if (!record) return null;

  const answer = {
    id: targetId,
    name: record.displayName,
    aliases: record.aliases,
  };
  return {
    correct: matchesAcceptedName(guess, answer),
    answerName: record.displayName,
  };
}

export function revealAnswers(teamId: string, targetIds: string[]): Record<string, string> {
  return Object.fromEntries(
    targetIds.flatMap((targetId) => {
      const result = checkGuess(teamId, targetId, '');
      return result ? [[targetId, result.answerName]] : [];
    }),
  );
}
