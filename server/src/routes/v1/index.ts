import { Router } from 'express';
import { z } from 'zod';
import { HttpError } from '../../middleware/errorHandler.js';
import {
  getFixturesForTeam,
  getPlayersForTeam,
  getTeamOrNull,
  listDivisionsWithTeams,
  opponentNameForFixture,
  venueForTeam,
} from '../../services/catalog.js';
import { simulateMatch } from '../../services/matchEngine.js';
import { createSave, getSave, listSaves } from '../../services/savesStore.js';
import type { CompetitionKind } from '../../types.js';

export const v1Router = Router();

v1Router.get('/divisions', (_req, res) => {
  res.json({ data: listDivisionsWithTeams() });
});

v1Router.get('/teams/:teamId', (req, res, next) => {
  try {
    const team = getTeamOrNull(req.params.teamId);
    if (!team) throw new HttpError(404, 'Team not found');
    res.json({ data: team });
  } catch (e) {
    next(e);
  }
});

v1Router.get('/teams/:teamId/players', (req, res, next) => {
  try {
    const team = getTeamOrNull(req.params.teamId);
    if (!team) throw new HttpError(404, 'Team not found');
    res.json({ data: getPlayersForTeam(team.id) });
  } catch (e) {
    next(e);
  }
});

v1Router.get('/teams/:teamId/fixtures', (req, res, next) => {
  try {
    const team = getTeamOrNull(req.params.teamId);
    if (!team) throw new HttpError(404, 'Team not found');
    const rows = getFixturesForTeam(team.id).map((f) => ({
      id: f.id,
      dateLabel: f.dateLabel,
      sortIndex: f.sortIndex,
      opponentName: opponentNameForFixture(f, team.id),
      venue: venueForTeam(f, team.id),
      competitionKind: f.competitionKind,
      competitionLabel: f.competitionLabel,
    }));
    res.json({ data: { teamId: team.id, fixtures: rows } });
  } catch (e) {
    next(e);
  }
});

const simulateBody = z.object({
  homeTeamId: z.string().min(1),
  awayTeamId: z.string().min(1),
  seed: z.number().int().optional(),
});

v1Router.post('/matches/simulate', (req, res, next) => {
  try {
    const parsed = simulateBody.safeParse(req.body);
    if (!parsed.success) {
      throw new HttpError(400, 'Invalid body', parsed.error.flatten());
    }
    const { homeTeamId, awayTeamId, seed } = parsed.data;
    const home = getTeamOrNull(homeTeamId);
    const away = getTeamOrNull(awayTeamId);
    if (!home || !away) throw new HttpError(404, 'Unknown team id');
    const hp = getPlayersForTeam(home.id);
    const ap = getPlayersForTeam(away.id);
    const allHome = [...hp.firstTeam, ...hp.subs, ...hp.reserves];
    const allAway = [...ap.firstTeam, ...ap.subs, ...ap.reserves];
    const result = simulateMatch(home, away, allHome, allAway, seed);
    res.json({ data: result });
  } catch (e) {
    next(e);
  }
});

v1Router.get('/saves', async (_req, res, next) => {
  try {
    const saves = await listSaves();
    res.json({ data: saves });
  } catch (e) {
    next(e);
  }
});

v1Router.post('/saves', async (req, res, next) => {
  try {
    const body = z
      .object({
        name: z.string().max(120).optional(),
        teamId: z.string().min(1),
      })
      .safeParse(req.body);
    if (!body.success) {
      throw new HttpError(400, 'Invalid body', body.error.flatten());
    }
    const team = getTeamOrNull(body.data.teamId);
    if (!team) throw new HttpError(404, 'Team not found');
    const save = await createSave({
      name: body.data.name ?? `${team.name} — career`,
      teamId: team.id,
    });
    res.status(201).json({ data: save });
  } catch (e) {
    next(e);
  }
});

v1Router.get('/saves/:saveId', async (req, res, next) => {
  try {
    const save = await getSave(req.params.saveId);
    if (!save) throw new HttpError(404, 'Save not found');
    res.json({ data: save });
  } catch (e) {
    next(e);
  }
});

/** Expose competition kind for client styling helpers (optional). */
v1Router.get('/meta/competition-kinds', (_req, res) => {
  const kinds: CompetitionKind[] = ['friendly', 'league', 'league_cup', 'european'];
  res.json({ data: kinds });
});
