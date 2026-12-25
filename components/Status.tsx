import { type ReactNode } from "react";
export function Status({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "live" | "quiet" | "bad" | "off";
}) {
  return (
    <span className="owner-status" data-tone={tone}>
      {children}
    </span>
  );
}
