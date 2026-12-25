import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
export function Fact({
  label,
  value,
  detail,
  href,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  href?: string;
}) {
  const content = (
    <>
      <strong>{value}</strong>
      <span>
        <b>{label}</b>
        {detail != null && <small>{detail}</small>}
      </span>
      {href && <ChevronRight size={16} />}
    </>
  );
  return href ? (
    <a className="owner-fact" href={href}>
      {content}
    </a>
  ) : (
    <div className="owner-fact">{content}</div>
  );
}
