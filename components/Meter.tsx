export function Meter({
  segments,
}: {
  segments: { label: string; amount: number; color: number; href: string }[];
}) {
  return (
    <>
      <div className="owner-meter" aria-hidden="true">
        {segments
          .filter((s) => s.amount > 0)
          .map((s) => (
            <span
              key={s.label}
              data-color={s.color}
              style={{ flex: s.amount }}
            />
          ))}
      </div>
      <div className="owner-legend">
        {segments.map((s) => (
          <a key={s.label} href={s.href} data-color={s.color}>
            <i />
            {s.label}
            <strong>{s.amount}</strong>
          </a>
        ))}
      </div>
    </>
  );
}
