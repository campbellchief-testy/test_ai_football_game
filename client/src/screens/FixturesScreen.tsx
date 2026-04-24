import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { useGame } from '../game/GameContext';
import type { DivisionDto, FixtureRowDto } from '../types/api';
import { competitionClass, opponentClass } from '../utils/fixtureColors';

export function FixturesScreen() {
  const { save } = useGame();
  const [divisions, setDivisions] = useState<DivisionDto[]>([]);
  const [listIndex, setListIndex] = useState(0);
  const [fixtures, setFixtures] = useState<FixtureRowDto[]>([]);

  const teams = divisions[0]?.teams ?? [];
  const selected = teams[listIndex];

  useEffect(() => {
    api.divisions().then(setDivisions).catch(console.error);
  }, []);

  useEffect(() => {
    const idx = teams.findIndex((t) => t.id === save.teamId);
    if (idx >= 0) setListIndex(idx);
  }, [save.teamId, teams]);

  const loadFx = useCallback(async (teamId: string) => {
    const r = await api.fixtures(teamId);
    setFixtures(r.fixtures);
  }, []);

  useEffect(() => {
    if (selected) void loadFx(selected.id);
  }, [loadFx, selected]);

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
        <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#f0f' }}>↑↓ · ↵ watch (use Match)</div>
      </aside>

      <section style={{ flex: 1, padding: '0.75rem 1rem', minWidth: 0 }}>
        <div
          style={{
            border: '1px solid #888',
            padding: '0.75rem',
            minHeight: '12rem',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ color: '#ccc', marginBottom: '0.5rem' }}>
            Fixtures — {selected?.name ?? '…'}
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '4.5rem 1fr 4rem 1.2fr',
              gap: '0.35rem 0.75rem',
              fontWeight: 600,
              color: '#888',
              borderBottom: '1px solid #444',
              paddingBottom: '0.35rem',
            }}
          >
            <span>Date</span>
            <span>Opponent</span>
            <span>Venue</span>
            <span>Competition</span>
          </div>
          {fixtures.map((f) => (
            <div
              key={f.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '4.5rem 1fr 4rem 1.2fr',
                gap: '0.35rem 0.75rem',
                padding: '0.2rem 0',
                borderBottom: '1px solid #222',
              }}
            >
              <span style={{ color: '#ccc' }}>{f.dateLabel}</span>
              <span className={opponentClass(f)}>{f.opponentName ?? '—'}</span>
              <span style={{ color: '#888' }}>{f.venue ?? '—'}</span>
              <span className={competitionClass(f)}>{f.competitionLabel}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#ff0' }}>
          PgDn / PgUp — more (scroll browser) · Esc — title
        </div>
      </section>
    </div>
  );
}
