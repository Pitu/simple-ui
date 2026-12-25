import { useId, useState, type ReactNode } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { Status } from "./Status";
export function EventRow({
  time,
  icon: Icon,
  label,
  reason,
  actor,
  related,
  success,
  children,
}: {
  time: string;
  icon: LucideIcon;
  label: string;
  reason?: string;
  actor: string;
  related?: string;
  success: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const toggle = () => setOpen(!open);
  return (
    <div className="security-row" data-expanded={open}>
      <button
        type="button"
        className="security-entry"
        aria-expanded={open}
        aria-controls={open ? detailId : undefined}
        onClick={toggle}
      >
        <time dateTime={time} title={time}>
          {time.slice(11, 19)}
        </time>
        <Icon size={19} className="security-icon" data-failed={!success} />
        <span className="security-action">
          <strong>{label}</strong>
          {reason && <small>{reason}</small>}
        </span>
        <span className="security-context">
          <span>{actor}</span>
          {related && <small>{related}</small>}
        </span>
        <Status tone={success ? "live" : "bad"}>
          {success ? "Succeeded" : "Failed"}
        </Status>
        <ChevronDown size={17} className="security-chevron" />
      </button>
      {open && (
        <div className="security-detail" id={detailId}>
          {children}
        </div>
      )}
    </div>
  );
}
