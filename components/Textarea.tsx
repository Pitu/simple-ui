import { useId, type ComponentProps } from "react";
export function Textarea({
  label,
  hint,
  error,
  ...props
}: ComponentProps<"textarea"> & {
  label: string;
  hint?: string;
  error?: string;
}) {
  const generated = useId();
  const id = props.id ?? generated;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <textarea
        rows={3}
        id={id}
        aria-invalid={!!error}
        aria-describedby={error || hint ? id + "-help" : undefined}
        {...props}
      />
      {(hint || error) && (
        <small
          id={id + "-help"}
          className={error ? "owner-error" : "owner-muted"}
        >
          {error || hint}
        </small>
      )}
    </div>
  );
}
