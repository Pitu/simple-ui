import { useId, type ComponentProps } from "react";
import { X } from "lucide-react";
import { IconButton } from "./IconButton";

export function Dialog({
  title,
  children,
  dismissible = true,
  onCancel,
  ...props
}: Omit<ComponentProps<"dialog">, "closedby"> & {
  title: string;
  dismissible?: boolean;
}) {
  const id = useId();
  return (
    <dialog
      className="password-dialog"
      aria-labelledby={id}
      {...props}
      closedby={dismissible ? "any" : "none"}
      onCancel={(event) => {
        if (!dismissible) event.preventDefault();
        onCancel?.(event);
      }}
    >
      <div className="owner-section-title">
        <h2 id={id}>{title}</h2>
        {dismissible && (
          <IconButton
            label="Close dialog"
            onClick={(event) => event.currentTarget.closest("dialog")?.close()}
          >
            <X size={18} />
          </IconButton>
        )}
      </div>
      {children}
    </dialog>
  );
}
