import { GameProvider } from './context/GameContext';
import Header from './components/Header';
import Board from './components/Board';
import Keyboard from './components/Keyboard';
import LengthSelector from './components/LengthSelector';
import GameOver from './components/GameOver';

function App() {
  return (
    <GameProvider>
      <div style={{
        minHeight: '100vh',
        background: '#121213',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <Header />

        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          maxWidth: 500,
          padding: '0 16px',
          boxSizing: 'border-box'
        }}>
          <LengthSelector />
          <Board />
          <Keyboard />
        </div>

        <GameOver />
      </div>
    </GameProvider>
  );
}

export default App;