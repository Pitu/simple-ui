import { useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";
export function Toast({
  children,
  onDismiss,
  duration = 6000,
}: {
  children: ReactNode;
  onDismiss: () => void;
  duration?: number;
}) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    if (!duration || hover || focus) return;
    const timer = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(timer);
  }, [onDismiss, duration, hover, focus]);
  return (
    <div
      className="owner-toast"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <span role="status">{children}</span>
      <IconButton label="Dismiss notification" onClick={onDismiss}>
        <X size={16} />
      </IconButton>
    </div>
  );
}
