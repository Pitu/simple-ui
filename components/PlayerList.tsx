import { useState, type ReactNode } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { IconButton } from "./IconButton";
import { usePageTransition } from "./usePageTransition";
export function PlayerList<T>({
  title,
  players,
  pageSize = 4,
  render,
}: {
  title: ReactNode;
  players: readonly T[];
  pageSize?: number;
  render: (player: T) => ReactNode;
}) {
  const [page, setPage] = useState(0);
  const size = Math.max(1, Math.floor(pageSize));
  const current = Math.min(
    page,
    Math.max(0, Math.ceil(players.length / size) - 1),
  );
  const start = current * size;
  const end = Math.min(start + size, players.length);
  const list = usePageTransition<HTMLDivElement>(current);
  return (
    <aside className="owner-participants">
      <div className="owner-section-title">
        <h2>{title}</h2>
        {players.length > size && (
          <div className="owner-pager">
            <span aria-live="polite" aria-atomic="true">
              {start + 1}–{end} of {players.length}
            </span>
            <IconButton
              label="Previous players"
              disabled={!start}
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft size={17} />
            </IconButton>
            <IconButton
              label="Next players"
              disabled={end === players.length}
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight size={17} />
            </IconButton>
          </div>
        )}
      </div>
      <div className="owner-people-list" ref={list}>
        {players.slice(start, end).map(render)}
      </div>
    </aside>
  );
}
