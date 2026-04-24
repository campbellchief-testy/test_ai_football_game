import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { RatingBars } from '../components/RatingBars';
import { useGame } from '../game/GameContext';
import type { DivisionDto, PlayerDto, TeamDto } from '../types/api';

const colorMap: Record<string, string> = {
  green: '#0f0',
  red: '#f44',
  yellow: '#ff0',
  cyan: '#0ff',
  white: '#fff',
};

export function SquadScreen() {
  const { save, team: myTeam } = useGame();
  const [divisions, setDivisions] = useState<DivisionDto[]>([]);
  const [listIndex, setListIndex] = useState(0);
  const [viewTeam, setViewTeam] = useState<TeamDto | null>(null);
  const [players, setPlayers] = useState<{
    firstTeam: PlayerDto[];
    subs: PlayerDto[];
    reserves: PlayerDto[];
  } | null>(null);

  const teams = divisions[0]?.teams ?? [];
  const selectedListTeam = teams[listIndex];

  useEffect(() => {
    api.divisions().then(setDivisions).catch(console.error);
  }, []);

  useEffect(() => {
    const idx = teams.findIndex((t) => t.id === save.teamId);
    if (idx >= 0) setListIndex(idx);
  }, [save.teamId, teams]);

  const loadTeam = useCallback(async (teamId: string) => {
    const [t, p] = await Promise.all([api.team(teamId), api.players(teamId)]);
    setViewTeam(t);
    setPlayers(p);
  }, []);

  useEffect(() => {
    if (selectedListTeam) void loadTeam(selectedListTeam.id);
  }, [loadTeam, selectedListTeam]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setListIndex((i) => Math.min(i + 1, Math.max(0, teams.length - 1)));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setListIndex((i) => Math.max(i - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [teams.length]);

  if (!viewTeam || !players) {
    return <div style={{ padding: '1rem', color: '#888' }}>Loading squad…</div>;
  }

  const isMine = viewTeam.id === myTeam.id;

  return (
    <div style={{ display: 'flex', minHeight: '100%', color: '#fff' }}>
      <aside
        style={{
          width: '14rem',
          borderRight: '1px solid #666',
          padding: '0.75rem',
          flexShrink: 0,
        }}
      >
        <div style={{ color: '#ff0', marginBottom: '0.5rem' }}>{divisions[0]?.name ?? 'LEAGUE'}</div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {teams.map((t, i) => (
            <li
              key={t.id}
              style={{
                padding: '0.15rem 0.25rem',
                background: i === listIndex ? '#555' : 'transparent',
                color: '#ff0',
              }}
            >
              {t.name}
              {t.id === save.teamId ? ' *' : ''}
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#f0f' }}>↑↓ move</div>
      </aside>

      <section
        style={{
          flex: '1 1 50%',
          borderRight: '1px solid #444',
          padding: '0.75rem 1rem',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h2 style={{ margin: 0, color: '#fff' }}>
            {viewTeam.name}{' '}
            <span style={{ color: '#888' }}>{viewTeam.formation}</span>
          </h2>
          {!isMine && (
            <span style={{ color: '#f0f', fontSize: '0.8rem' }}>scouting view</span>
          )}
        </div>

        <div style={{ marginTop: '0.75rem', color: '#ccc', fontSize: '0.85rem' }}>
          <div>
            <span style={{ color: '#888' }}>Confidence</span> {viewTeam.averages.confidence}
          </div>
          <div>
            <span style={{ color: '#888' }}>Fitness</span> {viewTeam.averages.fitness}
          </div>
          <div>
            <span style={{ color: '#888' }}>Energy</span> {viewTeam.averages.energy}
          </div>
          <div>
            <span style={{ color: '#888' }}>Hardness</span> {viewTeam.averages.hardness}
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <div style={{ color: '#ff0', marginBottom: '0.35rem' }}>Ratings</div>
          <RatingBars ratings={viewTeam.ratings} />
        </div>

        <div style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#0ff' }}>
          £ {viewTeam.value.toLocaleString()}
        </div>

        <div style={{ marginTop: '1rem' }}>
          <div style={{ color: '#ff0', marginBottom: '0.35rem' }}>Tactics</div>
          {Object.entries(viewTeam.tactics).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
              <span style={{ color: '#888', minWidth: '8rem' }}>{k}</span>
              <span style={{ color: '#fff' }}>{v}</span>
            </div>
          ))}
        </div>
      </section>

      <aside style={{ flex: '1 1 40%', padding: '0.75rem', minWidth: 0 }}>
        <div style={{ color: '#ff0', marginBottom: '0.35rem' }}>First team</div>
        <PlayerRows rows={players.firstTeam} />
        <div style={{ color: '#ff0', margin: '0.75rem 0 0.35rem' }}>Subs</div>
        <PlayerRows rows={players.subs} />
        <div style={{ color: '#ff0', margin: '0.75rem 0 0.35rem' }}>Reserves</div>
        <PlayerRows rows={players.reserves} />
        <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#f0f' }}>SPACEBAR — (reserved)</div>
      </aside>
    </div>
  );
}

function PlayerRows({ rows }: { rows: PlayerDto[] }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {rows.map((p) => (
        <li
          key={p.id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.85rem',
            color: colorMap[p.statusColor] ?? '#fff',
          }}
        >
          <span>{p.name}</span>
          <span style={{ color: '#888', width: '1.5rem', textAlign: 'right' }}>{p.positionCode}</span>
        </li>
      ))}
    </ul>
  );
}
