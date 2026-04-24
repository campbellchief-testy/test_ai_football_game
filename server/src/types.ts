export type PlayerStatusColor = 'green' | 'red' | 'yellow' | 'cyan' | 'white';

export type PlayerRole = 'first' | 'sub' | 'reserve';

export interface Player {
  id: string;
  teamId: string;
  name: string;
  positionCode: string;
  role: PlayerRole;
  statusColor: PlayerStatusColor;
}

export interface TeamAverages {
  confidence: string;
  fitness: string;
  energy: string;
  hardness: string;
}

export interface TeamRatings {
  goalkeeper: number;
  defence: number;
  midfield: number;
  attack: number;
}

export interface Team {
  id: string;
  divisionId: string;
  name: string;
  formation: string;
  value: number;
  averages: TeamAverages;
  ratings: TeamRatings;
  tactics: Record<string, string>;
}

export interface Division {
  id: string;
  name: string;
  teamIds: string[];
}

export type CompetitionKind = 'friendly' | 'league' | 'league_cup' | 'european';

export interface FixtureRow {
  id: string;
  dateLabel: string;
  sortIndex: number;
  homeTeamId: string;
  awayTeamId: string | null;
  competitionKind: CompetitionKind;
  competitionLabel: string;
}

export interface SaveGame {
  id: string;
  name: string;
  teamId: string;
  createdAt: string;
}

export interface MatchEvent {
  minute: number;
  text: string;
  tone: 'neutral' | 'home' | 'away' | 'foul';
}

export interface SimulateResult {
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  attendance: number;
  events: MatchEvent[];
}
