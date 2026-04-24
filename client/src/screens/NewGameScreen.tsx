import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import type { DivisionDto } from '../types/api';

export function NewGameScreen() {
  const navigate = useNavigate();
  const [divisions, setDivisions] = useState<DivisionDto[]>([]);
  const [teamIndex, setTeamIndex] = useState(0);
  const [name, setName] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const teams = divisions[0]?.teams ?? [];
  const selected = teams[teamIndex];

  useEffect(() => {
    api
      .divisions()
      .then(setDivisions)
      .catch((e) => setErr(e instanceof Error ? e.message : 'Failed to load divisions'));
  }, []);

  const start = useCallback(async () => {
    if (!selected) return;
    setBusy(true);
    setErr(null);
    try {
      const save = await api.createSave({
        teamId: selected.id,
        name: name.trim() || `${selected.name} — career`,
      });
      navigate(`/game/${save.id}/squad`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not create save');
    } finally {
      setBusy(false);
    }
  }, [name, navigate, selected]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setTeamIndex((i) => Math.min(i + 1, Math.max(0, teams.length - 1)));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setTeamIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        void start();
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        navigate('/');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, start, teams.length]);

  return (
    <div
      style={{
        minHeight: '100%',
        background: '#000',
        color: '#fff',
        padding: '1.5rem',
        fontFamily: 'inherit',
      }}
    >
      <h1 style={{ color: '#ff0', marginTop: 0 }}>NEW CAREER</h1>
      <p style={{ color: '#888' }}>Pick a club (↑↓) · Enter — start · Esc — title</p>

      {err && <p style={{ color: '#f44' }}>{err}</p>}

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <div style={{ minWidth: '240px' }}>
          <div style={{ color: '#0ff', marginBottom: '0.5rem' }}>{divisions[0]?.name ?? '…'}</div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {teams.map((t, i) => (
              <li
                key={t.id}
                style={{
                  padding: '0.2rem 0.4rem',
                  background: i === teamIndex ? '#444' : 'transparent',
                  color: '#ff0',
                }}
              >
                {t.name}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ flex: '1 1 280px' }}>
          <label style={{ display: 'block', color: '#f0f', marginBottom: '0.35rem' }}>Save name (optional)</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={selected ? `${selected.name} — career` : ''}
            style={{
              width: '100%',
              maxWidth: '28rem',
              background: '#111',
              border: '1px solid #666',
              color: '#fff',
              padding: '0.4rem 0.5rem',
              fontFamily: 'inherit',
            }}
          />
          <button
            type="button"
            disabled={!selected || busy}
            onClick={() => void start()}
            style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              background: '#222',
              border: '1px solid #0ff',
              color: '#0ff',
            }}
          >
            {busy ? 'Starting…' : 'Start career'}
          </button>
        </div>
      </div>
    </div>
  );
}
