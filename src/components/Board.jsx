import { useGame } from '../context/GameContext';

const Board = () => {
  const { guesses, currentGuess, wordLength, MAX_ATTEMPTS } = useGame();

  const emptyRows = MAX_ATTEMPTS - guesses.length - (guesses.length < MAX_ATTEMPTS ? 1 : 0);

  const tileSize = wordLength === 5 ? 'min(56px, 15vw)'
    : wordLength === 6 ? 'min(50px, 13vw)'
    : 'min(44px, 11vw)';

  const gap = 'min(6px, 1.5vw)';

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap, margin: '16px 0'
    }}>
      {guesses.map((g, i) => (
        <div key={i} style={{ display: 'flex', gap }}>
          {g.result.map((tile, j) => (
            <div key={j} style={{
              width: tileSize, height: tileSize,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'min(24px, 6vw)', fontWeight: 700, color: '#fff',
              background: tile.status === 'correct' ? '#538d4e'
                : tile.status === 'present' ? '#b59f3b'
                : tile.status === 'absent' ? '#3a3a3c' : 'transparent',
              border: '2px solid transparent',
              borderRadius: 4, textTransform: 'uppercase',
              transition: 'background 0.3s ease', userSelect: 'none'
            }}>
              {tile.letter}
            </div>
          ))}
        </div>
      ))}

      {guesses.length < MAX_ATTEMPTS && (
        <div style={{ display: 'flex', gap }}>
          {Array.from({ length: wordLength }).map((_, i) => (
            <div key={i} style={{
              width: tileSize, height: tileSize,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'min(24px, 6vw)', fontWeight: 700, color: '#fff',
              background: 'transparent',
              border: currentGuess[i] ? '2px solid #999' : '2px solid #3a3a3c',
              borderRadius: 4, textTransform: 'uppercase', userSelect: 'none'
            }}>
              {currentGuess[i] || ''}
            </div>
          ))}
        </div>
      )}

      {Array.from({ length: emptyRows }).map((_, i) => (
        <div key={i} style={{ display: 'flex', gap }}>
          {Array.from({ length: wordLength }).map((_, j) => (
            <div key={j} style={{
              width: tileSize, height: tileSize,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'transparent',
              border: '2px solid #3a3a3c',
              borderRadius: 4
            }} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;