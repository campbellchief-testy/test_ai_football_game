const BAR = 16;

function Bar({ label, value }: { label: string; value: number }) {
  const filled = Math.round((value / 100) * BAR);
  return (
    <div style={{ marginBottom: '0.35rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#ccc' }}>
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div style={{ display: 'flex', gap: 0, fontFamily: 'inherit', letterSpacing: 0 }}>
        {Array.from({ length: BAR }, (_, i) => (
          <span key={i} style={{ color: i < filled ? '#f0f' : '#333' }}>
            █
          </span>
        ))}
      </div>
    </div>
  );
}

export function RatingBars({
  ratings,
}: {
  ratings: { goalkeeper: number; defence: number; midfield: number; attack: number };
}) {
  return (
    <div>
      <Bar label="Goalkeeper" value={ratings.goalkeeper} />
      <Bar label="Defence" value={ratings.defence} />
      <Bar label="Midfield" value={ratings.midfield} />
      <Bar label="Attack" value={ratings.attack} />
    </div>
  );
}
