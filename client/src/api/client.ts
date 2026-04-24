import type {
  DivisionDto,
  FixtureRowDto,
  PlayerDto,
  SaveGameDto,
  SimulateResultDto,
  TeamDto,
} from '../types/api';

async function parseJson<T>(res: Response): Promise<T> {
  const body = (await res.json()) as { data?: T; error?: { message: string } };
  if (!res.ok) {
    throw new Error(body.error?.message ?? res.statusText);
  }
  if (body.data === undefined) {
    throw new Error('Invalid API response');
  }
  return body.data;
}

export const api = {
  divisions(): Promise<DivisionDto[]> {
    return fetch('/api/v1/divisions').then((r) => parseJson<DivisionDto[]>(r));
  },

  team(teamId: string): Promise<TeamDto> {
    return fetch(`/api/v1/teams/${teamId}`).then((r) => parseJson<TeamDto>(r));
  },

  players(teamId: string): Promise<{
    firstTeam: PlayerDto[];
    subs: PlayerDto[];
    reserves: PlayerDto[];
  }> {
    return fetch(`/api/v1/teams/${teamId}/players`).then((r) => parseJson(r));
  },

  fixtures(teamId: string): Promise<{ teamId: string; fixtures: FixtureRowDto[] }> {
    return fetch(`/api/v1/teams/${teamId}/fixtures`).then((r) => parseJson(r));
  },

  saves(): Promise<SaveGameDto[]> {
    return fetch('/api/v1/saves').then((r) => parseJson<SaveGameDto[]>(r));
  },

  save(saveId: string): Promise<SaveGameDto> {
    return fetch(`/api/v1/saves/${saveId}`).then((r) => parseJson<SaveGameDto>(r));
  },

  createSave(body: { name?: string; teamId: string }): Promise<SaveGameDto> {
    return fetch('/api/v1/saves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => parseJson<SaveGameDto>(r));
  },

  simulate(body: { homeTeamId: string; awayTeamId: string; seed?: number }): Promise<SimulateResultDto> {
    return fetch('/api/v1/matches/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => parseJson<SimulateResultDto>(r));
  },
};
