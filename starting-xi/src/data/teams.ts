export type CountryCode = 'BE' | 'PT' | 'NL' | 'AR' | 'GB-ENG' | 'CM' | 'BR' | 'SI';

export interface Player {
  id: string;
  name: string;
  shortName: string;
  aliases: string[];
  nationality: string;
  country: CountryCode;
}

export interface LineupSlot {
  id: string;
  playerId: string;
  number: number;
  role: string;
  roleName: string;
  x: number;
  y: number;
}

export interface AnswerRecord {
  displayName: string;
  aliases: string[];
  source: { label: string; url: string };
  reviewedAt: string;
}

export interface TeamQuiz {
  id: string;
  name: string;
  shortName: string;
  league: string;
  country: string;
  formation: string;
  reviewedAt: string;
  selectionNote: string;
  sources: { label: string; url: string }[];
  players: Player[];
  lineup: LineupSlot[];
  manager: AnswerRecord;
  stadium: AnswerRecord;
}

export interface PublicLineupTarget {
  id: string;
  kind: 'player';
  number: number;
  role: string;
  roleName: string;
  x: number;
  y: number;
  nationality: string;
  country: CountryCode;
}

export interface PublicTeamTarget {
  id: 'manager' | 'stadium';
  kind: 'manager' | 'stadium';
  label: string;
  prompt: string;
}

export interface PublicTeamQuiz {
  id: string;
  name: string;
  shortName: string;
  league: string;
  country: string;
  formation: string;
  reviewedAt: string;
  selectionNote: string;
  sources: { label: string; url: string }[];
  lineup: PublicLineupTarget[];
  teamTargets: PublicTeamTarget[];
}

// Squad membership, numbers and sporting nationalities were checked against
// the club and UEFA on the review date. Selection and pitch roles are editorial.
// Provider IDs can be added to these records when API imports are introduced.
export const manchesterUnited: TeamQuiz = {
  id: 'manchester-united',
  name: 'Manchester United',
  shortName: 'Man United',
  league: 'Premier League',
  country: 'England',
  formation: '4–2–3–1',
  reviewedAt: '2026-11-25',
  selectionNote:
    'Our take on United’s strongest XI, assuming everyone is fit. The selection and formation are curated.',
  sources: [
    { label: 'Official club squad', url: 'https://www.manutd.com/en/teams/mens-team' },
    {
      label: 'UEFA squad & nationalities',
      url: 'https://www.uefa.com/nationalassociations/teams/52682--man-utd/squad/',
    },
  ],
  players: [
    {
      id: 'lammens',
      name: 'Senne Lammens',
      shortName: 'Lammens',
      aliases: ['Lammens'],
      nationality: 'Belgium',
      country: 'BE',
    },
    {
      id: 'dalot',
      name: 'Diogo Dalot',
      shortName: 'Dalot',
      aliases: ['Dalot'],
      nationality: 'Portugal',
      country: 'PT',
    },
    {
      id: 'de-ligt',
      name: 'Matthijs de Ligt',
      shortName: 'De Ligt',
      aliases: ['De Ligt', 'deLigt'],
      nationality: 'Netherlands',
      country: 'NL',
    },
    {
      id: 'martinez',
      name: 'Lisandro Martínez',
      shortName: 'Martínez',
      aliases: ['Martínez'],
      nationality: 'Argentina',
      country: 'AR',
    },
    {
      id: 'shaw',
      name: 'Luke Shaw',
      shortName: 'Shaw',
      aliases: ['Shaw'],
      nationality: 'England',
      country: 'GB-ENG',
    },
    {
      id: 'baleba',
      name: 'Carlos Baleba',
      shortName: 'Baleba',
      aliases: ['Baleba', 'Carlos Noom Baleba'],
      nationality: 'Cameroon',
      country: 'CM',
    },
    {
      id: 'mainoo',
      name: 'Kobbie Mainoo',
      shortName: 'Mainoo',
      aliases: ['Mainoo'],
      nationality: 'England',
      country: 'GB-ENG',
    },
    {
      id: 'mbeumo',
      name: 'Bryan Mbeumo',
      shortName: 'Mbeumo',
      aliases: ['Mbeumo'],
      nationality: 'Cameroon',
      country: 'CM',
    },
    {
      id: 'fernandes',
      name: 'Bruno Fernandes',
      shortName: 'Fernandes',
      aliases: ['Fernandes'],
      nationality: 'Portugal',
      country: 'PT',
    },
    {
      id: 'cunha',
      name: 'Matheus Cunha',
      shortName: 'Cunha',
      aliases: ['Cunha'],
      nationality: 'Brazil',
      country: 'BR',
    },
    {
      id: 'sesko',
      name: 'Benjamin Šeško',
      shortName: 'Šeško',
      aliases: ['Šeško'],
      nationality: 'Slovenia',
      country: 'SI',
    },
  ],
  manager: {
    displayName: 'Mauricio Pochettino',
    aliases: ['Pochettino'],
    source: {
      label: 'Mauricio Pochettino, head coach',
      url: 'https://www.manutd.com/en/news/mauricio-pochettino-press-conference-after-crystal-palace-13-dec-2026',
    },
    reviewedAt: '2026-12-19',
  },
  stadium: {
    displayName: 'Old Trafford',
    aliases: [],
    source: {
      label: 'Visiting supporters guide',
      url: 'https://www.manutd.com/en/club/visit-old-trafford/visiting-supporters-guide',
    },
    reviewedAt: '2026-12-19',
  },
  lineup: [
    { id: 'st', playerId: 'sesko', number: 30, role: 'ST', roleName: 'Striker', x: 50, y: 11 },
    { id: 'lw', playerId: 'cunha', number: 10, role: 'LW', roleName: 'Left winger', x: 20, y: 30 },
    {
      id: 'cam',
      playerId: 'fernandes',
      number: 8,
      role: 'CAM',
      roleName: 'Attacking midfielder',
      x: 50,
      y: 30,
    },
    {
      id: 'rw',
      playerId: 'mbeumo',
      number: 19,
      role: 'RW',
      roleName: 'Right winger',
      x: 80,
      y: 30,
    },
    {
      id: 'ldm',
      playerId: 'baleba',
      number: 20,
      role: 'DM',
      roleName: 'Defensive midfielder',
      x: 35,
      y: 49,
    },
    {
      id: 'rcm',
      playerId: 'mainoo',
      number: 37,
      role: 'CM',
      roleName: 'Central midfielder',
      x: 65,
      y: 49,
    },
    { id: 'lb', playerId: 'shaw', number: 23, role: 'LB', roleName: 'Left back', x: 12, y: 69 },
    {
      id: 'lcb',
      playerId: 'martinez',
      number: 6,
      role: 'CB',
      roleName: 'Left centre back',
      x: 37,
      y: 69,
    },
    {
      id: 'rcb',
      playerId: 'de-ligt',
      number: 4,
      role: 'CB',
      roleName: 'Right centre back',
      x: 63,
      y: 69,
    },
    { id: 'rb', playerId: 'dalot', number: 2, role: 'RB', roleName: 'Right back', x: 88, y: 69 },
    { id: 'gk', playerId: 'lammens', number: 1, role: 'GK', roleName: 'Goalkeeper', x: 50, y: 89 },
  ],
};

export const teams: TeamQuiz[] = [manchesterUnited];

export function toPublicTeam(team: TeamQuiz): PublicTeamQuiz {
  return {
    id: team.id,
    name: team.name,
    shortName: team.shortName,
    league: team.league,
    country: team.country,
    formation: team.formation,
    reviewedAt: team.reviewedAt,
    selectionNote: team.selectionNote,
    sources: team.sources,
    lineup: team.lineup.map((slot) => {
      const player = getPlayer(team, slot);
      return {
        id: slot.id,
        kind: 'player',
        number: slot.number,
        role: slot.role,
        roleName: slot.roleName,
        x: slot.x,
        y: slot.y,
        nationality: player.nationality,
        country: player.country,
      };
    }),
    teamTargets: [
      {
        id: 'manager',
        kind: 'manager',
        label: 'Manager',
        prompt: 'Who is Manchester United’s current head coach?',
      },
      {
        id: 'stadium',
        kind: 'stadium',
        label: 'Home stadium',
        prompt: 'What is Manchester United’s home stadium?',
      },
    ],
  };
}

export function getPlayer(team: TeamQuiz, slot: LineupSlot): Player {
  const player = team.players.find((item) => item.id === slot.playerId);
  if (!player) throw new Error(`Unknown player for lineup slot ${slot.id}`);
  return player;
}
