import type { ComponentProps } from "react";
import { Spinner } from "./Spinner";
export function Button({
  variant = "secondary",
  loading = false,
  children,
  disabled,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "text" | "destructive";
  loading?: boolean;
}) {
  const style =
    variant === "secondary" || variant === "destructive"
      ? "owner-button"
      : "owner-" + variant;
  return (
    <button
      type="button"
      className={style + " " + className}
      data-variant={variant}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size={16} />}
      {children}
    </button>
  );
}
