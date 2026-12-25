const dayMs = 86400000;
const utcDay = (time: number) => Math.floor(time / dayMs) * dayMs;
const number = new Intl.NumberFormat("en-US");
export const count = (value: number) => number.format(value);
export const quantity = (value: number, unit: string, plural = `${unit}s`) =>
  `${count(value)} ${value === 1 ? unit : plural}`;

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const longDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const fullDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export const dateLabel = (time: number) => shortDate.format(time);
export const date = (time: number | null) =>
  time ? longDate.format(time) : "Not recorded";
export const timestamp = (time: number) => `${fullDate.format(time)} UTC`;
export function when(time: number, today: number) {
  if (!time) return "No play yet";
  const days = Math.round((today - utcDay(time)) / dayMs);
  if (!days) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 31) return `${days} days ago`;
  return date(time);
}

type CsvValue = string | number | null;
export function csv(rows: CsvValue[][]) {
  return rows
    .map((row) =>
      row
        .map((value) => {
          let text = String(value ?? "");
          // Names and media labels can be supplied by participants.
          if (typeof value === "string" && /^[\s\uFEFF]*[=+@-]/.test(text))
            text = `'${text}`;
          return `"${text.replaceAll('"', '""')}"`;
        })
        .join(","),
    )
    .join("\r\n");
}

export function download(name: string, rows: CsvValue[][]) {
  const url = URL.createObjectURL(
    new Blob([csv(rows)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
