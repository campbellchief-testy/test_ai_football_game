import { Navigate, Route, Routes } from 'react-router-dom';
import { GameProvider } from './game/GameProvider';
import { FixturesScreen } from './screens/FixturesScreen';
import { GameShell } from './screens/GameShell';
import { MatchScreen } from './screens/MatchScreen';
import { NewGameScreen } from './screens/NewGameScreen';
import { SquadScreen } from './screens/SquadScreen';
import { TitleScreen } from './screens/TitleScreen';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<TitleScreen />} />
      <Route path="/new" element={<NewGameScreen />} />
      <Route path="/game/:saveId" element={<GameProvider />}>
        <Route element={<GameShell />}>
          <Route index element={<Navigate to="squad" replace />} />
          <Route path="squad" element={<SquadScreen />} />
          <Route path="fixtures" element={<FixturesScreen />} />
          <Route path="match" element={<MatchScreen />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
