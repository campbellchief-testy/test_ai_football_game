import type { FixtureRowDto } from '../types/api';

/** Opponent / venue column styling (retro reference). */
export function opponentClass(f: FixtureRowDto): string {
  if (f.opponentName == null) return 'fx-opp-neutral';
  const { competitionKind, venue } = f;
  if (competitionKind === 'friendly') {
    return venue === 'home' ? 'fx-opp-home-friendly' : 'fx-opp-away-friendly';
  }
  if (competitionKind === 'league') {
    return venue === 'home' ? 'fx-opp-home-league' : 'fx-opp-away-league';
  }
  if (competitionKind === 'league_cup') {
    return venue === 'home' ? 'fx-opp-home-cup' : 'fx-opp-away-cup';
  }
  if (competitionKind === 'european') {
    return venue === 'home' ? 'fx-opp-home-euro' : 'fx-opp-away-euro';
  }
  return 'fx-opp-neutral';
}

export function competitionClass(f: FixtureRowDto): string {
  if (f.competitionKind === 'league') return 'fx-comp-league';
  return 'fx-comp-cup';
}
