import { useId, type ComponentProps } from "react";
import { Dialog } from "./Dialog";
import { Button } from "./Button";

export function Alert({
  children,
  action = "OK",
  ...props
}: Omit<ComponentProps<typeof Dialog>, "role"> & { action?: string }) {
  const message = useId();
  return (
    <Dialog {...props} role="alertdialog" aria-describedby={message}>
      <div className="alert-message" id={message}>
        {children}
      </div>
      <form method="dialog" className="owner-actions">
        <Button type="submit" variant="primary" value="acknowledged">
          {action}
        </Button>
      </form>
    </Dialog>
  );
}
