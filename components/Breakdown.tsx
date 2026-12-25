import { type ReactNode } from "react";
import { count } from "./format";
export function Breakdown({ data }: { data: [string, ReactNode][] }) {
  return (
    <dl className="owner-breakdown">
      {data.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{typeof value === "number" ? count(value) : value}</dd>
        </div>
      ))}
    </dl>
  );
}
