import { useGame } from '../context/GameContext';

const LengthSelector = () => {
  const { wordLength, handleLengthChange } = useGame();

  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      gap: 10, justifyContent: 'center', marginTop: 8
    }}>
      <span style={{ color: '#818384', fontSize: 13, fontWeight: 500 }}>
        Word length:
      </span>
      {[5, 6, 7].map(len => (
        <button
          key={len}
          onClick={() => handleLengthChange(len)}
          style={{
            width: 36, height: 36,
            borderRadius: 8,
            border: 'none',
            background: wordLength === len ? '#538d4e' : '#818384',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
        >
          {len}
        </button>
      ))}
    </div>
  );
};

export default LengthSelector;