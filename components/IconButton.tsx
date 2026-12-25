import { type ComponentProps } from "react";
export function IconButton({
  label,
  ...props
}: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      className="owner-icon"
      aria-label={label}
      title={label}
      {...props}
    />
  );
}
