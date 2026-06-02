import { useGame } from '../context/GameContext';

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫']
];

const Keyboard = () => {
  const { usedKeys, addLetter, removeLetter, submitGuess } = useGame();

  const getKeyColor = (key) => {
    const status = usedKeys[key];
    if (status === 'correct') return '#538d4e';
    if (status === 'present') return '#b59f3b';
    if (status === 'absent') return '#3a3a3c';
    return '#818384';
  };

  const handleKey = (key) => {
    if (key === '⌫') removeLetter();
    else if (key === 'ENTER') submitGuess();
    else addLetter(key);
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: 6, marginTop: 8,
      width: '100%', padding: '0 4px', boxSizing: 'border-box'
    }}>
      {ROWS.map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: 4, width: '100%', justifyContent: 'center' }}>
          {row.map(key => (
            <button
              key={key}
              onClick={() => handleKey(key)}
              style={{
                flex: key === 'ENTER' || key === '⌫' ? 1.5 : 1,
                maxWidth: key === 'ENTER' || key === '⌫' ? 56 : 36,
                minWidth: 0,
                height: 44,
                borderRadius: 6,
                border: 'none',
                background: getKeyColor(key),
                color: '#fff',
                fontSize: key === 'ENTER' ? 10 : 14,
                fontWeight: 700,
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'background 0.2s',
                padding: 0
              }}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Keyboard;