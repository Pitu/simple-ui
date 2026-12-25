import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
export function Select(
  props: Omit<ComponentProps<"select">, "multiple" | "size">,
) {
  return (
    <div className="owner-select">
      <select {...props} />
      <ChevronDown size={16} aria-hidden="true" />
    </div>
  );
}
