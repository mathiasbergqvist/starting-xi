import type { Player } from '../data/teams';

export interface MatchableAnswer {
  id: string;
  name: string;
  aliases: string[];
}

export function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

// Bounded, length-aware Damerau–Levenshtein matching counts adjacent swaps as
// one typo. Short names stay exact; prefixes are never accepted as answers.
export function editDistance(left: string, right: string): number {
  const matrix = Array.from({ length: left.length + 1 }, () =>
    Array<number>(right.length + 1).fill(0),
  );
  for (let i = 0; i <= left.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= right.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1);
      }
    }
  }
  return matrix[left.length][right.length];
}

export function acceptedNames(player: Player): string[] {
  return [player.name, ...player.aliases].map(normalizeName);
}

export function matchesAcceptedName(guess: string, answer: MatchableAnswer): boolean {
  const normalized = normalizeName(guess);
  if (!normalized) return false;
  const aliases = [answer.name, ...answer.aliases].map(normalizeName);
  if (aliases.includes(normalized)) return true;
  return aliases.some((alias) => {
    const tolerance = alias.length <= 4 ? 0 : alias.length <= 8 ? 1 : 2;
    if (!tolerance || normalized.length < 4 || alias.startsWith(normalized)) return false;
    if (Math.abs(normalized.length - alias.length) > tolerance) return false;
    return editDistance(normalized, alias) <= tolerance;
  });
}

export function matchesPlayer(guess: string, target: Player, squad: Player[]): boolean {
  const normalized = normalizeName(guess);
  if (!normalized) return false;
  const aliases = acceptedNames(target);
  if (aliases.includes(normalized)) return true;

  // A real squadmate's name always remains a wrong answer at this position.
  if (squad.some((player) => player.id !== target.id && acceptedNames(player).includes(normalized)))
    return false;
  return matchesAcceptedName(guess, target);
}
