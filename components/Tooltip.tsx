import { Tooltip as Tip } from "@base-ui/react/tooltip";
import { useId, type ReactElement } from "react";
export function Tooltip({
  children,
  content,
}: {
  children: ReactElement;
  content: string;
}) {
  const id = useId();
  return (
    <Tip.Root>
      <Tip.Trigger aria-describedby={id} render={children} />
      <Tip.Portal keepMounted>
        <Tip.Positioner sideOffset={7} className="owner-floating">
          <Tip.Popup
            id={id}
            role="tooltip"
            className="owner-surface owner-tooltip"
          >
            {content}
          </Tip.Popup>
        </Tip.Positioner>
      </Tip.Portal>
    </Tip.Root>
  );
}
