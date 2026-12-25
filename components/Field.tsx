import { useState, useId, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { IconButton } from "./IconButton";
export function Field({
  label,
  error,
  hint,
  type = "text",
  ...props
}: ComponentProps<"input"> & { label: string; error?: string; hint?: string }) {
  const id = useId();
  const [visible, show] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={type === "password" ? "owner-secret" : undefined}>
        <input
          {...props}
          id={id}
          type={visible ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error || hint ? id + "-help" : undefined}
        />
        {type === "password" && (
          <IconButton
            label={visible ? "Hide password" : "Show password"}
            onClick={() => show(!visible)}
          >
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </IconButton>
        )}
      </div>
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
