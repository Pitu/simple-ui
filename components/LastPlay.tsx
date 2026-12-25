import { timestamp, when } from "./format";
export function LastPlay({ time, today }: { time: number; today: number }) {
  return time ? (
    <time dateTime={new Date(time).toISOString()} title={timestamp(time)}>
      {when(time, today)}
    </time>
  ) : (
    <span className="owner-muted">No play yet</span>
  );
}
