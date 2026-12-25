import { type ReactNode } from "react";
import { Hexagon } from "lucide-react";
import { date } from "./format";
export function CampaignName({
  table,
  detail,
}: {
  table: { name: string; color: number; created: number };
  detail?: ReactNode;
}) {
  return (
    <span className="owner-identity">
      <span aria-hidden="true" className="owner-die" data-color={table.color}>
        <Hexagon size={33} strokeWidth={1.4} />
        <svg
          viewBox="0 0 24 24"
          width="33"
          height="33"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          aria-hidden="true"
        >
          <path
            d="m3.6 7 8.4-1.5L20.4 7 18 16l-6 5.5L6 16 3.6 7ZM12 2.5v3L18 16H6L12 5.5M3.6 17 6 16m12 0 2.4 1"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>
        <strong>{table.name}</strong>
        <small>{detail ?? `Created ${date(table.created)}`}</small>
      </span>
    </span>
  );
}
