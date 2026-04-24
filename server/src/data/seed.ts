import type { Division, FixtureRow, Player, Team } from '../types.js';

const divisionSuper: Division = {
  id: 'div-super',
  name: 'SUPER LEAGUE',
  teamIds: [
    'team-milan',
    'team-barcelona',
    'team-juventus',
    'team-madrid',
    'team-inter',
    'team-parma',
    'team-mufc',
    'team-psv',
  ],
};

const baseTeams: Team[] = [
  {
    id: 'team-milan',
    divisionId: 'div-super',
    name: 'AC Milan',
    formation: '4-3-3',
    value: 34_700_000,
    averages: {
      confidence: 'ok',
      fitness: 'average',
      energy: 'so-so',
      hardness: 'average',
    },
    ratings: { goalkeeper: 72, defence: 78, midfield: 74, attack: 76 },
    tactics: {
      Positioning: 'push forward',
      Possession: 'keep the ball',
      Passing: 'long passes',
      Aggression: 'go in hard',
      Defence: 'half pitch',
      Protection: 'sag back to box',
      Offside: 'play safe',
      Marking: 'man to man',
    },
  },
  {
    id: 'team-barcelona',
    divisionId: 'div-super',
    name: 'Barcelona',
    formation: '4-3-3',
    value: 41_200_000,
    averages: {
      confidence: 'high',
      fitness: 'good',
      energy: 'good',
      hardness: 'average',
    },
    ratings: { goalkeeper: 70, defence: 72, midfield: 88, attack: 85 },
    tactics: {
      Positioning: 'push forward',
      Possession: 'keep the ball',
      Passing: 'short passes',
      Aggression: 'fair',
      Defence: 'high line',
      Protection: 'press',
      Offside: 'trap',
      Marking: 'zonal',
    },
  },
  {
    id: 'team-juventus',
    divisionId: 'div-super',
    name: 'Juventus',
    formation: '4-4-2',
    value: 38_900_000,
    averages: {
      confidence: 'ok',
      fitness: 'average',
      energy: 'average',
      hardness: 'hard',
    },
    ratings: { goalkeeper: 75, defence: 82, midfield: 76, attack: 73 },
    tactics: {
      Positioning: 'balanced',
      Possession: 'mixed',
      Passing: 'mixed',
      Aggression: 'go in hard',
      Defence: 'deep',
      Protection: 'sag back to box',
      Offside: 'play safe',
      Marking: 'man to man',
    },
  },
  {
    id: 'team-madrid',
    divisionId: 'div-super',
    name: 'Real Madrid',
    formation: '4-2-3-1',
    value: 45_000_000,
    averages: {
      confidence: 'high',
      fitness: 'good',
      energy: 'good',
      hardness: 'average',
    },
    ratings: { goalkeeper: 76, defence: 78, midfield: 84, attack: 88 },
    tactics: {
      Positioning: 'push forward',
      Possession: 'direct',
      Passing: 'long passes',
      Aggression: 'fair',
      Defence: 'half pitch',
      Protection: 'mixed',
      Offside: 'mixed',
      Marking: 'zonal',
    },
  },
  {
    id: 'team-inter',
    divisionId: 'div-super',
    name: 'Inter Milan',
    formation: '3-5-2',
    value: 36_500_000,
    averages: {
      confidence: 'ok',
      fitness: 'average',
      energy: 'so-so',
      hardness: 'hard',
    },
    ratings: { goalkeeper: 74, defence: 80, midfield: 77, attack: 75 },
    tactics: {
      Positioning: 'balanced',
      Possession: 'keep the ball',
      Passing: 'mixed',
      Aggression: 'go in hard',
      Defence: 'half pitch',
      Protection: 'sag back to box',
      Offside: 'play safe',
      Marking: 'man to man',
    },
  },
  {
    id: 'team-parma',
    divisionId: 'div-super',
    name: 'Parma',
    formation: '4-4-2',
    value: 18_200_000,
    averages: {
      confidence: 'low',
      fitness: 'average',
      energy: 'average',
      hardness: 'average',
    },
    ratings: { goalkeeper: 65, defence: 68, midfield: 66, attack: 64 },
    tactics: {
      Positioning: 'sit deep',
      Possession: 'direct',
      Passing: 'long passes',
      Aggression: 'fair',
      Defence: 'deep',
      Protection: 'sag back to box',
      Offside: 'play safe',
      Marking: 'zonal',
    },
  },
  {
    id: 'team-mufc',
    divisionId: 'div-super',
    name: 'Manchester Utd',
    formation: '4-3-3',
    value: 39_800_000,
    averages: {
      confidence: 'ok',
      fitness: 'good',
      energy: 'good',
      hardness: 'hard',
    },
    ratings: { goalkeeper: 73, defence: 75, midfield: 78, attack: 80 },
    tactics: {
      Positioning: 'push forward',
      Possession: 'direct',
      Passing: 'mixed',
      Aggression: 'go in hard',
      Defence: 'half pitch',
      Protection: 'press',
      Offside: 'trap',
      Marking: 'mixed',
    },
  },
  {
    id: 'team-psv',
    divisionId: 'div-super',
    name: 'PSV Eindhoven',
    formation: '4-3-3',
    value: 22_400_000,
    averages: {
      confidence: 'ok',
      fitness: 'average',
      energy: 'average',
      hardness: 'average',
    },
    ratings: { goalkeeper: 68, defence: 70, midfield: 72, attack: 71 },
    tactics: {
      Positioning: 'balanced',
      Possession: 'keep the ball',
      Passing: 'short passes',
      Aggression: 'fair',
      Defence: 'half pitch',
      Protection: 'mixed',
      Offside: 'play safe',
      Marking: 'zonal',
    },
  },
];

function playersForMilan(): Player[] {
  const tid = 'team-milan';
  const first: Omit<Player, 'id'>[] = [
    { teamId: tid, name: 'S Rossi', positionCode: 'G', role: 'first', statusColor: 'green' },
    { teamId: tid, name: 'M Tassotti', positionCode: 'D', role: 'first', statusColor: 'cyan' },
    { teamId: tid, name: 'F Baresi', positionCode: 'C', role: 'first', statusColor: 'green' },
    { teamId: tid, name: 'A Costacurta', positionCode: 'C', role: 'first', statusColor: 'yellow' },
    { teamId: tid, name: 'P Maldini', positionCode: 'B', role: 'first', statusColor: 'green' },
    { teamId: tid, name: 'F Rijkaard', positionCode: 'M', role: 'first', statusColor: 'cyan' },
    { teamId: tid, name: 'C Ancelotti', positionCode: 'M', role: 'first', statusColor: 'white' },
    { teamId: tid, name: 'R Donadoni', positionCode: 'W', role: 'first', statusColor: 'green' },
    { teamId: tid, name: 'G Van Basten', positionCode: 'S', role: 'first', statusColor: 'red' },
    { teamId: tid, name: 'M Gullit', positionCode: 'S', role: 'first', statusColor: 'cyan' },
    { teamId: tid, name: 'M Massaro', positionCode: 'S', role: 'first', statusColor: 'yellow' },
  ];
  const subs: Omit<Player, 'id'>[] = [
    { teamId: tid, name: 'A Colombo', positionCode: 'G', role: 'sub', statusColor: 'white' },
    { teamId: tid, name: 'S Battistini', positionCode: 'D', role: 'sub', statusColor: 'white' },
  ];
  const reserves: Omit<Player, 'id'>[] = [
    { teamId: tid, name: 'E Albertini', positionCode: 'M', role: 'reserve', statusColor: 'cyan' },
    { teamId: tid, name: 'D Simone', positionCode: 'M', role: 'reserve', statusColor: 'yellow' },
  ];
  let i = 0;
  const map = (p: Omit<Player, 'id'>): Player => ({
    ...p,
    id: `pl-milan-${i++}`,
  });
  return [...first.map(map), ...subs.map(map), ...reserves.map(map)];
}

function genericSquad(teamId: string, prefix: string): Player[] {
  const codes = ['G', 'D', 'D', 'C', 'C', 'M', 'M', 'M', 'W', 'S', 'S'];
  const first = codes.map((code, idx) => ({
    id: `${prefix}-f${idx}`,
    teamId,
    name: `Player ${idx + 1}`,
    positionCode: code,
    role: 'first' as const,
    statusColor: (idx % 4 === 0 ? 'green' : idx % 4 === 1 ? 'cyan' : 'white') as Player['statusColor'],
  }));
  const subs = [0, 1].map((idx) => ({
    id: `${prefix}-s${idx}`,
    teamId,
    name: `Sub ${idx + 1}`,
    positionCode: 'M',
    role: 'sub' as const,
    statusColor: 'yellow' as const,
  }));
  const reserves = [0, 1].map((idx) => ({
    id: `${prefix}-r${idx}`,
    teamId,
    name: `Res ${idx + 1}`,
    positionCode: 'D',
    role: 'reserve' as const,
    statusColor: 'white' as const,
  }));
  return [...first, ...subs, ...reserves];
}

const players: Player[] = [
  ...playersForMilan(),
  ...genericSquad('team-barcelona', 'pl-barca'),
  ...genericSquad('team-juventus', 'pl-juve'),
  ...genericSquad('team-madrid', 'pl-madrid'),
  ...genericSquad('team-inter', 'pl-inter'),
  ...genericSquad('team-parma', 'pl-parma'),
  ...genericSquad('team-mufc', 'pl-mufc'),
  ...genericSquad('team-psv', 'pl-psv'),
];

/** Global schedule rows; filter by team participation. */
const fixtures: FixtureRow[] = [
  {
    id: 'fx-1',
    dateLabel: 'Aug 3',
    sortIndex: 1,
    homeTeamId: 'team-inter',
    awayTeamId: 'team-psv',
    competitionKind: 'friendly',
    competitionLabel: 'Friendly #1',
  },
  {
    id: 'fx-2',
    dateLabel: 'Aug 10',
    sortIndex: 2,
    homeTeamId: 'team-milan',
    awayTeamId: 'team-parma',
    competitionKind: 'league',
    competitionLabel: 'League match #1',
  },
  {
    id: 'fx-3',
    dateLabel: 'Aug 17',
    sortIndex: 3,
    homeTeamId: 'team-barcelona',
    awayTeamId: 'team-milan',
    competitionKind: 'league',
    competitionLabel: 'League match #2',
  },
  {
    id: 'fx-4',
    dateLabel: 'Aug 24',
    sortIndex: 4,
    homeTeamId: 'team-milan',
    awayTeamId: 'team-juventus',
    competitionKind: 'league_cup',
    competitionLabel: 'League Cup Rd1',
  },
  {
    id: 'fx-5',
    dateLabel: 'Aug 27',
    sortIndex: 5,
    homeTeamId: 'team-inter',
    awayTeamId: null,
    competitionKind: 'league_cup',
    competitionLabel: 'League Cup Rd2',
  },
  {
    id: 'fx-6',
    dateLabel: 'Spt 1',
    sortIndex: 6,
    homeTeamId: 'team-madrid',
    awayTeamId: 'team-milan',
    competitionKind: 'european',
    competitionLabel: 'Eurpn Cup R#1 L#1',
  },
  {
    id: 'fx-7',
    dateLabel: 'Spt 8',
    sortIndex: 7,
    homeTeamId: 'team-milan',
    awayTeamId: 'team-mufc',
    competitionKind: 'league',
    competitionLabel: 'League match #3',
  },
  {
    id: 'fx-8',
    dateLabel: 'Spt 15',
    sortIndex: 8,
    homeTeamId: 'team-parma',
    awayTeamId: 'team-barcelona',
    competitionKind: 'league',
    competitionLabel: 'League match #4',
  },
  {
    id: 'fx-9',
    dateLabel: 'Spt 18',
    sortIndex: 9,
    homeTeamId: 'team-juventus',
    awayTeamId: null,
    competitionKind: 'friendly',
    competitionLabel: 'Friendly #2',
  },
  {
    id: 'fx-10',
    dateLabel: 'Spt 25',
    sortIndex: 10,
    homeTeamId: 'team-mufc',
    awayTeamId: 'team-inter',
    competitionKind: 'league',
    competitionLabel: 'League match #5',
  },
  {
    id: 'fx-11',
    dateLabel: 'Oct 2',
    sortIndex: 11,
    homeTeamId: 'team-milan',
    awayTeamId: 'team-madrid',
    competitionKind: 'european',
    competitionLabel: 'Eurpn Cup R#1 L#2',
  },
  {
    id: 'fx-12',
    dateLabel: 'Oct 9',
    sortIndex: 12,
    homeTeamId: 'team-psv',
    awayTeamId: 'team-juventus',
    competitionKind: 'league',
    competitionLabel: 'League match #6',
  },
];

export const divisions: Division[] = [divisionSuper];

export function getTeams(): Team[] {
  return baseTeams;
}

export function getPlayers(): Player[] {
  return players;
}

export function getFixtures(): FixtureRow[] {
  return fixtures;
}
