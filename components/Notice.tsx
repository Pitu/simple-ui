import { type ReactNode } from "react";
export function Notice({
  children,
  error = false,
}: {
  children: ReactNode;
  error?: boolean;
}) {
  return (
    <div
      className={error ? "owner-note owner-error" : "owner-note"}
      role={error ? "alert" : "status"}
    >
      {children}
    </div>
  );
}
