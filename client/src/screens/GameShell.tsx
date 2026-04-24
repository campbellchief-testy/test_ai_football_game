import type { CSSProperties } from 'react';
import { useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useGame } from '../game/GameContext';

const linkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
  color: isActive ? '#ff0' : '#0ff',
  textDecoration: 'none',
  marginRight: '1.25rem',
});

export function GameShell() {
  const { save, team, saveId } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        navigate('/');
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === '1') navigate(`/game/${saveId}/squad`);
      if (e.key === '2') navigate(`/game/${saveId}/fixtures`);
      if (e.key === '3') navigate(`/game/${saveId}/match`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, saveId]);

  return (
    <div
      style={{
        minHeight: '100%',
        background: '#000',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'inherit',
      }}
    >
      <header
        style={{
          borderBottom: '1px solid #666',
          padding: '0.5rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span style={{ color: '#ff0' }}>ONE — NIL</span>
        <span style={{ color: '#888' }}>|</span>
        <span>
          {save.name} — <span style={{ color: '#0ff' }}>{team.name}</span>
        </span>
        <nav style={{ marginLeft: 'auto' }}>
          <NavLink to={`/game/${saveId}/squad`} style={linkStyle} end={false}>
            [1] Squad
          </NavLink>
          <NavLink to={`/game/${saveId}/fixtures`} style={linkStyle}>
            [2] Fixtures
          </NavLink>
          <NavLink to={`/game/${saveId}/match`} style={linkStyle}>
            [3] Match
          </NavLink>
        </nav>
      </header>
      <main style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </main>
      <footer
        style={{
          borderTop: '1px solid #444',
          padding: '0.35rem 1rem',
          fontSize: '0.8rem',
          color: '#f0f',
        }}
      >
        Esc — title · 1 — squad · 2 — fixtures · 3 — match
      </footer>
    </div>
  );
}
