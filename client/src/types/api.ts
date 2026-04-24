export interface DivisionDto {
  id: string;
  name: string;
  teams: { id: string; name: string }[];
}

export interface TeamDto {
  id: string;
  divisionId: string;
  name: string;
  formation: string;
  value: number;
  averages: Record<string, string>;
  ratings: { goalkeeper: number; defence: number; midfield: number; attack: number };
  tactics: Record<string, string>;
}

export interface PlayerDto {
  id: string;
  teamId: string;
  name: string;
  positionCode: string;
  role: 'first' | 'sub' | 'reserve';
  statusColor: string;
}

export interface FixtureRowDto {
  id: string;
  dateLabel: string;
  sortIndex: number;
  opponentName: string | null;
  venue: 'home' | 'away' | null;
  competitionKind: string;
  competitionLabel: string;
}

export interface SaveGameDto {
  id: string;
  name: string;
  teamId: string;
  createdAt: string;
}

export interface MatchEventDto {
  minute: number;
  text: string;
  tone: string;
}

export interface SimulateResultDto {
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number;
  awayScore: number;
  attendance: number;
  events: MatchEventDto[];
}
