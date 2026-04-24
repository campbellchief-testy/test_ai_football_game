import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import type { SaveGameDto } from '../types/api';

export function TitleScreen() {
  const navigate = useNavigate();
  const [saves, setSaves] = useState<SaveGameDto[]>([]);
  const [sel, setSel] = useState(0);
  const [hint, setHint] = useState('');
  const [loadError, setLoadError] = useState<string | null>(null);

  const refresh = useCallback(() => {
    api
      .saves()
      .then(setSaves)
      .catch((e) => setLoadError(e instanceof Error ? e.message : 'Could not list saves'));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'y') {
        setHint('load');
        return;
      }
      if (k === 'n') {
        e.preventDefault();
        navigate('/new');
        return;
      }
      if (hint === 'load' || saves.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSel((i) => Math.min(i + 1, Math.max(0, saves.length - 1)));
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSel((i) => Math.max(i - 1, 0));
        }
        if (e.key === 'Enter' && saves[sel]) {
          e.preventDefault();
          navigate(`/game/${saves[sel].id}/squad`);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hint, navigate, saves, sel]);

  return (
    <div
      style={{
        minHeight: '100%',
        background: 'var(--title-blue)',
        color: 'var(--white)',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'inherit',
      }}
    >
      <div style={{ flex: 1, display: 'grid', placeItems: 'center', textAlign: 'center', padding: '2rem' }}>
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              letterSpacing: '0.15em',
              fontWeight: 700,
            }}
          >
            ONE — NIL
          </h1>
          <p style={{ marginTop: '0.75rem', opacity: 0.95 }}>Advanced management for football addicts</p>
          <p style={{ marginTop: '2rem', fontSize: '0.85rem', opacity: 0.85 }}>(c) NEW ERA 1992 — web tribute</p>
        </div>
      </div>

      <div
        style={{
          background: '#000',
          color: '#fff',
          padding: '0.75rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          borderTop: '2px solid #fff',
        }}
      >
        <span style={{ color: '#f0f' }}>
          Load a saved game? Y — list · N — new career · Enter — open selected
        </span>
      </div>

      {loadError && (
        <div style={{ background: '#300', color: '#faa', padding: '0.5rem 1rem' }}>{loadError}</div>
      )}

      {(hint === 'load' || saves.length > 0) && (
        <div
          style={{
            background: '#000',
            color: '#ff0',
            padding: '1rem',
            maxHeight: '40vh',
            overflow: 'auto',
            borderTop: '1px solid #444',
          }}
        >
          <div style={{ color: '#0ff', marginBottom: '0.5rem' }}>Saved careers (↑↓ Enter)</div>
          {saves.length === 0 ? (
            <div style={{ color: '#888' }}>No saves yet — press N for new career.</div>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {saves.map((s, i) => (
                <li
                  key={s.id}
                  style={{
                    padding: '0.25rem 0.5rem',
                    background: i === sel ? '#444' : 'transparent',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    setSel(i);
                    navigate(`/game/${s.id}/squad`);
                  }}
                >
                  {s.name}{' '}
                  <span style={{ color: '#888' }}>({new Date(s.createdAt).toLocaleString()})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
