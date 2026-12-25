import { type ReactNode } from "react";
export function Person({
  user,
  detail,
}: {
  user: { name: string; username: string };
  detail?: ReactNode;
}) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toUpperCase();
  return (
    <span className="owner-identity">
      <span className="owner-avatar" aria-hidden="true">
        {initials}
      </span>
      <span>
        <strong>{user.name}</strong>
        <small>{detail ?? `@${user.username}`}</small>
      </span>
    </span>
  );
}
