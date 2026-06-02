const Tile = ({ letter, status, isActive }) => {
  const getBackground = () => {
    if (status === 'correct') return '#538d4e';
    if (status === 'present') return '#b59f3b';
    if (status === 'absent') return '#3a3a3c';
    return 'transparent';
  };

  const getBorder = () => {
    if (status) return '2px solid transparent';
    if (isActive && letter) return '2px solid #999';
    return '2px solid #3a3a3c';
  };

  return (
    <div style={{
      width: 56, height: 56,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 24, fontWeight: 700, color: '#fff',
      background: getBackground(),
      border: getBorder(),
      borderRadius: 4,
      textTransform: 'uppercase',
      transition: 'background 0.3s ease',
      userSelect: 'none'
    }}>
      {letter}
    </div>
  );
};

export default Tile;