import { useLayoutEffect, useRef, type ComponentProps } from "react";
export function Checkbox({
  label,
  indeterminate = false,
  ...props
}: Omit<ComponentProps<"input">, "type" | "ref"> & {
  label: string;
  indeterminate?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate, props.checked]);
  return (
    <label className="owner-choice">
      <input type="checkbox" {...props} ref={input} />
      {label}
    </label>
  );
}
