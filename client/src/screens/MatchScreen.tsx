import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';
import { useGame } from '../game/GameContext';
import type { MatchEventDto, SimulateResultDto } from '../types/api';

export function MatchScreen() {
  const { team: myTeam } = useGame();
  const [opponents, setOpponents] = useState<{ id: string; name: string }[]>([]);
  const [oppIndex, setOppIndex] = useState(0);
  const [swapSides, setSwapSides] = useState(false);
  const [result, setResult] = useState<SimulateResultDto | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    api
      .divisions()
      .then((d) => {
        const t = d[0]?.teams.filter((x) => x.id !== myTeam.id) ?? [];
        setOpponents(t);
      })
      .catch(console.error);
  }, [myTeam.id]);

  const opponent = opponents[oppIndex];

  const { homeTeamId, awayTeamId, homeName, awayName } = useMemo(() => {
    const a = myTeam.id;
    const b = opponent?.id ?? '';
    const h = swapSides ? b : a;
    const aw = swapSides ? a : b;
    return {
      homeTeamId: h,
      awayTeamId: aw,
      homeName: swapSides ? opponent?.name ?? 'Away' : myTeam.name,
      awayName: swapSides ? myTeam.name : opponent?.name ?? 'Away',
    };
  }, [myTeam.id, myTeam.name, opponent, swapSides]);

  const run = useCallback(async () => {
    if (!opponent) return;
    setBusy(true);
    setErr(null);
    try {
      const seed = Math.floor(Math.random() * 2_000_000_000);
      const data = await api.simulate({ homeTeamId, awayTeamId, seed });
      setResult(data);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Simulate failed');
    } finally {
      setBusy(false);
    }
  }, [awayTeamId, homeTeamId, opponent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOppIndex((i) => Math.min(i + 1, Math.max(0, opponents.length - 1)));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setOppIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        void run();
      }
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setSwapSides((s) => !s);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [opponents.length, run]);

  const homeScore = result?.homeScore ?? 0;
  const awayScore = result?.awayScore ?? 0;
  const attendance = result?.attendance ?? 28474;
  const minute = result ? 90 : 0;

  return (
    <div style={{ padding: '0.75rem 1rem', color: '#fff', fontFamily: 'inherit' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: '0.75rem',
          alignItems: 'start',
          border: '1px solid #f44',
          padding: '0.5rem',
          marginBottom: '0.75rem',
        }}
      >
        <div>
          <div style={{ color: 'var(--home-blue)', fontWeight: 700 }}>{homeName}</div>
          <div
            style={{
              marginTop: '0.25rem',
              border: '1px solid #888',
              width: '3rem',
              textAlign: 'center',
              color: '#0ff',
              fontSize: '1.25rem',
            }}
          >
            {homeScore}
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: '#888' }}>ONE / NIL</div>
          <div style={{ color: '#888', fontSize: '0.85rem' }}>{attendance.toLocaleString()}</div>
          <div style={{ fontSize: '2rem', color: '#0ff', fontWeight: 700 }}>{minute}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: 'var(--away-green)', fontWeight: 700 }}>{awayName}</div>
          <div
            style={{
              marginTop: '0.25rem',
              border: '1px solid #888',
              width: '3rem',
              marginLeft: 'auto',
              textAlign: 'center',
              color: '#0ff',
              fontSize: '1.25rem',
            }}
          >
            {awayScore}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <div
          style={{
            flex: '1 1 200px',
            border: '1px solid #f44',
            minHeight: '12rem',
            padding: '0.5rem',
            background: 'var(--grass)',
          }}
        >
          <AsciiPitch />
        </div>
        <div
          style={{
            flex: '1 1 220px',
            border: '1px solid #888',
            padding: '0.5rem',
            maxHeight: '14rem',
            overflow: 'auto',
            fontSize: '0.8rem',
          }}
        >
          <div style={{ color: '#888', marginBottom: '0.35rem' }}>commentary</div>
          {(result?.events ?? []).map((ev, i) => (
            <CommentaryLine key={`${ev.minute}-${i}`} ev={ev} />
          ))}
          {!result && <div style={{ color: '#666' }}>Press R — run match</div>}
        </div>
      </div>

      <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <div style={{ color: '#f0f' }}>
          <span style={{ color: '#ff0' }}>Opponent (↑↓)</span>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, color: '#ff0' }}>
          {opponents.map((t, i) => (
            <li key={t.id} style={{ background: i === oppIndex ? '#444' : 'transparent' }}>
              {t.name}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setSwapSides((s) => !s)}
          style={{ background: '#222', border: '1px solid #666', color: '#0ff', padding: '0.35rem 0.6rem' }}
        >
          S — swap home/away
        </button>
        <button
          type="button"
          disabled={!opponent || busy}
          onClick={() => void run()}
          style={{ background: '#222', border: '1px solid #f44', color: '#f88', padding: '0.35rem 0.6rem' }}
        >
          {busy ? '…' : 'R — run'}
        </button>
      </div>
      {err && <p style={{ color: '#f44' }}>{err}</p>}
      <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#888' }}>
        spacebar — commentary focus (reserved) · F9 — menu (reserved)
      </div>
    </div>
  );
}

function toneColor(tone: string): string {
  if (tone === 'foul') return '#f44';
  if (tone === 'home') return '#66aaff';
  if (tone === 'away') return '#88ff88';
  return '#ccc';
}

function CommentaryLine({ ev }: { ev: MatchEventDto }) {
  return (
    <div style={{ color: toneColor(ev.tone), marginBottom: '0.2rem' }}>
      <span style={{ color: '#888' }}>{ev.minute}&apos;</span> {ev.text}
    </div>
  );
}

function AsciiPitch() {
  const rows = [
    '┌──────────────────────────────┐',
    '│          HOME AREA           │',
    '│    M     C        S          │',
    '│         · o                  │',
    '│  D   D       B   W           │',
    '│              G               │',
    '│    b     c     f             │',
    '│          AWAY AREA           │',
    '└──────────────────────────────┘',
  ];
  return (
    <pre
      style={{
        margin: 0,
        color: '#ddd',
        fontSize: 'clamp(0.55rem, 1.4vw, 0.75rem)',
        lineHeight: 1.15,
        whiteSpace: 'pre',
        fontFamily: 'inherit',
      }}
    >
      {rows.join('\n')}
    </pre>
  );
}
