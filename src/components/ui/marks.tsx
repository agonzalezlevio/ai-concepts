export function Bar({ percent, tone = '' }: { percent: number; tone?: string }) {
  return (
    <span className="bar">
      <i className={tone} style={{ width: `${percent}%` }} />
    </span>
  );
}

export function Dots({ count }: { count: number }) {
  return (
    <span className="dots">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}
