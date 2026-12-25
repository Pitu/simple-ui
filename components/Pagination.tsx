import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";
export function Pagination({
  label,
  current,
  pages,
  onChange,
}: {
  label: string;
  current: number;
  pages: number;
  onChange: (page: number) => void;
}) {
  return (
    <nav className="owner-pagination" aria-label={label}>
      <Button
        type="button"
        disabled={!current}
        onClick={() => onChange(current - 1)}
      >
        <ChevronLeft size={16} />
        Previous
      </Button>
      <span aria-live="polite">
        Page {current + 1} of {pages}
      </span>
      <Button
        type="button"
        disabled={current + 1 === pages}
        onClick={() => onChange(current + 1)}
      >
        Next
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
