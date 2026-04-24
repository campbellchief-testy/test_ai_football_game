import type { MatchEvent, Player, SimulateResult, Team } from '../types.js';

function mulberry32(seed: number): () => number {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function teamStrength(team: Team): number {
  const { goalkeeper, defence, midfield, attack } = team.ratings;
  const base = goalkeeper * 0.2 + defence * 0.26 + midfield * 0.3 + attack * 0.24;
  let mod = 1;
  const pass = team.tactics['Passing'] ?? '';
  if (pass.includes('long')) mod += 0.02;
  if (pass.includes('short')) mod += 0.04;
  const agg = team.tactics['Aggression'] ?? '';
  if (agg.includes('hard')) mod += 0.03;
  return base * mod;
}

function pickPlayer(rng: () => number, players: Player[], codes: string[]): string {
  const pool = players.filter((p) => codes.includes(p.positionCode));
  const list = pool.length ? pool : players;
  return list[Math.floor(rng() * list.length)]?.name ?? 'Unknown';
}

export function simulateMatch(
  home: Team,
  away: Team,
  homePlayers: Player[],
  awayPlayers: Player[],
  seed = Date.now(),
): SimulateResult {
  const rng = mulberry32(seed >>> 0);
  const hStr = teamStrength(home);
  const aStr = teamStrength(away);
  const events: MatchEvent[] = [];
  let homeScore = 0;
  let awayScore = 0;

  const push = (minute: number, text: string, tone: MatchEvent['tone']) => {
    events.push({ minute, text, tone });
  };

  for (let m = 3; m <= 88; m += Math.floor(4 + rng() * 7)) {
    const roll = rng();
    if (roll < 0.42) {
      const atk = rng() < hStr / (hStr + aStr) ? 'home' : 'away';
      const sideName = atk === 'home' ? home.name : away.name;
      const pl = pickPlayer(rng, atk === 'home' ? homePlayers : awayPlayers, ['M', 'W', 'S']);
      push(m, `${pl} probes down the flank`, atk);
    } else if (roll < 0.62) {
      const def = rng() < 0.5 ? 'home' : 'away';
      const pl = pickPlayer(rng, def === 'home' ? homePlayers : awayPlayers, ['D', 'C', 'M']);
      push(m, `tackle by ${pl.split(' ')[1] ?? pl}`, def === 'home' ? 'home' : 'away');
    } else if (roll < 0.72) {
      const side = rng() < 0.5 ? 'home' : 'away';
      const pl = pickPlayer(rng, side === 'home' ? homePlayers : awayPlayers, ['S', 'M', 'W']);
      push(m, `${pl} is brought down`, side === 'home' ? 'home' : 'away');
    } else if (roll < 0.78) {
      const fouler = rng() < 0.5 ? 'home' : 'away';
      const pl = pickPlayer(rng, fouler === 'home' ? homePlayers : awayPlayers, ['D', 'M']);
      push(m, `FOUL by ${pl.split(' ')[1] ?? pl}`, 'foul');
    } else if (roll < 0.83) {
      push(m, 'crowd roars after a near miss', 'neutral');
    } else if (roll < 0.88) {
      const chanceHome = hStr / (hStr + aStr);
      if (rng() < chanceHome) {
        const sc = pickPlayer(rng, homePlayers, ['S', 'M', 'W']);
        homeScore += 1;
        push(m, `GOAL! ${sc} — ${home.name}`, 'home');
      } else {
        const sc = pickPlayer(rng, awayPlayers, ['S', 'M', 'W']);
        awayScore += 1;
        push(m, `GOAL! ${sc} — ${away.name}`, 'away');
      }
    }
  }

  if (events.length === 0) {
    push(1, 'kickoff — both sides cagey', 'neutral');
  }

  const attendance = 18_000 + Math.floor(rng() * 42_000);

  return {
    homeTeamId: home.id,
    awayTeamId: away.id,
    homeScore,
    awayScore,
    attendance,
    events: events.sort((a, b) => a.minute - b.minute),
  };
}
