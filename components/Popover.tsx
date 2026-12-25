import { useId, type ReactNode } from "react";
export function Popover({
  trigger,
  label,
  children,
  menu = false,
}: {
  trigger: ReactNode;
  label: string;
  children: ReactNode;
  menu?: boolean;
}) {
  const id = useId();
  return (
    <div className={menu ? "owner-account" : undefined}>
      <button
        type="button"
        className={menu ? undefined : "owner-icon"}
        aria-label={label}
        popoverTarget={id}
      >
        {trigger}
      </button>
      <div
        id={id}
        className={menu ? "owner-menu" : "owner-definitions"}
        popover="auto"
        onClick={(e) => {
          if ((e.target as Element).closest("a,button"))
            e.currentTarget.hidePopover();
        }}
      >
        {children}
      </div>
    </div>
  );
}
