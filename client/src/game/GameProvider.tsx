import { useCallback, useEffect, useState } from 'react';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { api } from '../api/client';
import type { SaveGameDto, TeamDto } from '../types/api';
import { GameContext } from './GameContext';

export function GameProvider() {
  const { saveId } = useParams();
  const [save, setSave] = useState<SaveGameDto | null>(null);
  const [team, setTeam] = useState<TeamDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!saveId) return;
    setLoading(true);
    setError(null);
    try {
      const s = await api.save(saveId);
      const t = await api.team(s.teamId);
      setSave(s);
      setTeam(t);
    } catch (e) {
      setSave(null);
      setTeam(null);
      setError(e instanceof Error ? e.message : 'Failed to load save');
    } finally {
      setLoading(false);
    }
  }, [saveId]);

  useEffect(() => {
    void load();
  }, [load]);

  if (!saveId) {
    return <Navigate to="/" replace />;
  }

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100%',
          background: '#000',
          color: '#0f0',
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'inherit',
        }}
      >
        Loading…
      </div>
    );
  }

  if (error || !save || !team) {
    return (
      <div
        style={{
          minHeight: '100%',
          background: '#000',
          color: '#f66',
          padding: '2rem',
          fontFamily: 'inherit',
        }}
      >
        <p>{error ?? 'Save missing'}</p>
        <a href="/" style={{ color: '#0ff' }}>
          Title
        </a>
      </div>
    );
  }

  return (
    <GameContext.Provider value={{ saveId, save, team, refresh: load }}>
      <Outlet />
    </GameContext.Provider>
  );
}
