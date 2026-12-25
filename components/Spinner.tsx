import { LoaderCircle } from "lucide-react";
export function Spinner({
  label,
  size = 18,
}: {
  label?: string;
  size?: number;
}) {
  return (
    <span
      className="owner-spinner"
      role={label ? "status" : undefined}
      aria-hidden={!label}
    >
      <LoaderCircle size={size} aria-hidden="true" />
      {label && <span className="owner-visually-hidden">{label}</span>}
    </span>
  );
}
