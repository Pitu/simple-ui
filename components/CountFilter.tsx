export function CountFilter({
  label: groupLabel,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; count: number; alert?: boolean }[];
  value: string;
  onChange: (label: string) => void;
}) {
  return (
    <div className="security-shortcuts" role="group" aria-label={groupLabel}>
      {options.map(({ label, count, alert }) => (
        <button
          key={label}
          type="button"
          data-alert={alert}
          aria-pressed={value === label}
          onClick={() => onChange(label)}
        >
          {label} <strong>{count}</strong>
        </button>
      ))}
    </div>
  );
}
