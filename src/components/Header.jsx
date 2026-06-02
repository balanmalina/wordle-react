import { useGame } from '../context/GameContext';

const Header = () => {
  const { startNewGame } = useGame();

  return (
    <div style={{
      width: '100%',
      borderBottom: '1px solid #3a3a3c',
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxSizing: 'border-box'
    }}>
      <div style={{ width: 80 }} />

      <h1 style={{
        color: '#fff',
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: 6,
        textTransform: 'uppercase',
        margin: 0
      }}>
        Wordle
      </h1>

      <button
        onClick={() => startNewGame()}
        style={{
          width: 80,
          padding: '8px 0',
          borderRadius: 8,
          border: '1px solid #818384',
          background: 'transparent',
          color: '#fff',
          fontSize: 12,
          fontWeight: 600,
          cursor: 'pointer',
          letterSpacing: 1
        }}
      >
        NEW GAME
      </button>
    </div>
  );
};

export default Header;