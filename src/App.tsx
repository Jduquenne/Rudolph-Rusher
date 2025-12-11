import { HashRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layout/MainLayout';
import { BootScreen } from './pages/BootScreen';
import { Menu } from './pages/Menu';
import { GameView } from './pages/GameView';
import { GameOver } from './pages/GameOver';
import { Highscores } from './pages/Highscores';
import { Settings } from './pages/Settings';

function App() {
  return (
    <HashRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<BootScreen />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/game" element={<GameView />} />
          <Route path="/gameover" element={<GameOver />} />
          <Route path="/highscores" element={<Highscores />} />
          <Route path="/settings" element={<Settings />} /> {/* NOUVELLE ROUTE */}
        </Routes>
      </MainLayout>
    </HashRouter>
  );
}

export default App;