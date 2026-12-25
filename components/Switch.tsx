import type { ComponentProps } from "react";
export function Switch({
  label,
  ...props
}: Omit<ComponentProps<"input">, "type" | "role"> & { label: string }) {
  return (
    <label className="owner-choice">
      <input type="checkbox" role="switch" {...props} />
      {label}
    </label>
  );
}
