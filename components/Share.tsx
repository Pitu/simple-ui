export function Share({ percent, color }: { percent: number; color: number }) {
  return (
    <div className="owner-share" data-color={color}>
      <span>
        <i style={{ width: percent + "%" }} />
      </span>
      {percent}%
    </div>
  );
}
