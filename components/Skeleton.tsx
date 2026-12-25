import type { CSSProperties } from "react";
export function Skeleton({
  width = "100%",
  height = 14,
  circle = false,
}: {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  circle?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className="owner-skeleton"
      style={{
        width: circle ? height : width,
        height,
        borderRadius: circle ? "50%" : 6,
      }}
    />
  );
}
