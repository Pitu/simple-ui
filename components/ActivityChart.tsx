import { useState } from "react";
import { count, dateLabel, quantity } from "./format";
export type Bucket = {
  date: number;
  end: number;
  rolls: number;
  people: number;
  parts: {
    id: string;
    rolls: number;
    table: { name: string; color: number };
  }[];
};
function spanLabel(bucket: Bucket) {
  return bucket.date === bucket.end
    ? dateLabel(bucket.date)
    : `${dateLabel(bucket.date)} – ${dateLabel(bucket.end)}`;
}

export function ActivityChart({
  series,
  selected,
  choose,
}: {
  series: Bucket[];
  selected?: Bucket;
  choose: (bucket?: Bucket) => void;
}) {
  const [hovered, setHovered] = useState<number>();
  const peak = Math.max(1, ...series.map((bucket) => bucket.rolls));
  const unit = peak === 1 ? 1 : Math.max(2, 10 ** Math.floor(Math.log10(peak)));
  const max = Math.ceil(peak / unit) * unit;
  const interval = Math.ceil(series.length / 6);
  return (
    <div className="owner-chart" onMouseLeave={() => setHovered(undefined)}>
      <div className="owner-axis" aria-hidden="true">
        <span>{count(max)}</span>
        {max > 1 && <span>{count(Math.floor(max / 2))}</span>}
        <span>0</span>
      </div>
      <fieldset className="owner-columns" aria-label="Rolls by period">
        {series.map((bucket, index) => {
          const active = bucket.date === selected?.date;
          const preview = hovered === bucket.date;
          const showLabel =
            index === series.length - 1 ||
            (index % interval === 0 && index < series.length - interval + 1);
          return (
            <button
              type="button"
              key={bucket.date}
              data-dim={!!selected && !active}
              aria-pressed={active}
              aria-label={`${spanLabel(bucket)}, ${quantity(bucket.rolls, "roll")}, ${quantity(bucket.people, "person", "people")}`}
              onKeyDown={(e) => {
                if (e.key === "Escape") setHovered(undefined);
              }}
              onMouseEnter={() => setHovered(bucket.date)}
              onFocus={() => setHovered(bucket.date)}
              onBlur={() => setHovered(undefined)}
              onClick={() => choose(active ? undefined : bucket)}
            >
              <span
                className="owner-bar"
                style={{ height: `${(bucket.rolls / max) * 100}%` }}
                data-empty={!bucket.rolls}
                data-play={bucket.people > 0}
              >
                {bucket.parts.map(
                  (part) =>
                    part.rolls > 0 && (
                      <span
                        key={part.id}
                        data-color={part.table?.color}
                        style={{ flex: part.rolls }}
                      />
                    ),
                )}
              </span>
              {showLabel && (
                <span className="owner-tick">{dateLabel(bucket.date)}</span>
              )}
              {preview && (
                <span
                  className="owner-tip"
                  data-edge={
                    index < series.length / 4
                      ? "left"
                      : index >= series.length * 0.75
                        ? "right"
                        : undefined
                  }
                >
                  <strong>{spanLabel(bucket)}</strong>
                  <span>
                    {quantity(bucket.rolls, "roll")} ·{" "}
                    {quantity(bucket.people, "person", "people")}
                  </span>
                  {bucket.parts.slice(0, 4).map((part) => (
                    <span key={part.id} data-color={part.table?.color}>
                      <i />
                      {part.table?.name}
                    </span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </fieldset>
    </div>
  );
}
