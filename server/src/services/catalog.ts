import { divisions, getFixtures, getPlayers, getTeams } from '../data/seed.js';
import type { FixtureRow, Player, Team } from '../types.js';
const teams = getTeams();
const players = getPlayers();
const fixtures = getFixtures();

const teamById = new Map(teams.map((t) => [t.id, t]));
const playerByTeam = new Map<string, Player[]>();

for (const p of players) {
  const list = playerByTeam.get(p.teamId) ?? [];
  list.push(p);
  playerByTeam.set(p.teamId, list);
}

export function listDivisionsWithTeams(): {
  id: string;
  name: string;
  teams: { id: string; name: string }[];
}[] {
  return divisions.map((d) => ({
    id: d.id,
    name: d.name,
    teams: d.teamIds
      .map((id) => teamById.get(id))
      .filter(Boolean)
      .map((t) => ({ id: t!.id, name: t!.name })),
  }));
}

export function getTeamOrNull(id: string): Team | null {
  return teamById.get(id) ?? null;
}

export function getPlayersForTeam(teamId: string): {
  firstTeam: Player[];
  subs: Player[];
  reserves: Player[];
} {
  const list = playerByTeam.get(teamId) ?? [];
  return {
    firstTeam: list.filter((p) => p.role === 'first'),
    subs: list.filter((p) => p.role === 'sub'),
    reserves: list.filter((p) => p.role === 'reserve'),
  };
}

export function getFixturesForTeam(teamId: string): FixtureRow[] {
  return fixtures
    .filter((f) => f.homeTeamId === teamId || f.awayTeamId === teamId)
    .sort((a, b) => a.sortIndex - b.sortIndex);
}

export function opponentNameForFixture(f: FixtureRow, viewerTeamId: string): string | null {
  if (f.homeTeamId === viewerTeamId) {
    return f.awayTeamId ? teamById.get(f.awayTeamId)?.name ?? f.awayTeamId : null;
  }
  if (f.awayTeamId === viewerTeamId) {
    return teamById.get(f.homeTeamId)?.name ?? f.homeTeamId;
  }
  return null;
}

export function venueForTeam(f: FixtureRow, teamId: string): 'home' | 'away' | null {
  if (f.homeTeamId === teamId) return 'home';
  if (f.awayTeamId === teamId) return 'away';
  return null;
}
