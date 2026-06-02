import { useGame } from '../context/GameContext';

const GameOver = () => {
  const { gameStatus, targetWord, guesses, startNewGame, MAX_ATTEMPTS } = useGame();

  if (gameStatus === 'playing') return null;

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 999
    }}>
      <div style={{
        background: '#121213',
        border: '1px solid #3a3a3c',
        borderRadius: 16,
        padding: '2rem',
        textAlign: 'center',
        minWidth: 280
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>
          {gameStatus === 'won' ? '🎉' : '😞'}
        </div>

        <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
          {gameStatus === 'won' ? 'You Won!' : 'Game Over!'}
        </h2>

        {gameStatus === 'won' && (
          <p style={{ color: '#818384', fontSize: 14, marginBottom: 8 }}>
            Solved in {guesses.length} / {MAX_ATTEMPTS} attempts
          </p>
        )}

        {gameStatus === 'lost' && (
          <>
            <p style={{ color: '#818384', fontSize: 14, marginBottom: 4 }}>
              The word was:
            </p>
            <p style={{ color: '#538d4e', fontSize: 24, fontWeight: 700, marginBottom: 8, letterSpacing: 4 }}>
              {targetWord}
            </p>
          </>
        )}

        <button
          onClick={() => startNewGame()}
          style={{
            marginTop: 16,
            padding: '12px 32px',
            borderRadius: 8,
            border: 'none',
            background: '#538d4e',
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          New Game
        </button>
      </div>
    </div>
  );
};

export default GameOver;