import { Menu } from "@base-ui/react/menu";
import { ChevronDown } from "lucide-react";
export function DropdownMenu({
  label,
  items,
}: {
  label: string;
  items: readonly {
    label: string;
    disabled?: boolean;
    destructive?: boolean;
    onSelect: () => void;
  }[];
}) {
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className="owner-button">
        {label}
        <ChevronDown size={16} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          className="owner-floating"
          align="start"
          sideOffset={6}
        >
          <Menu.Popup className="owner-surface owner-dropdown">
            {items.map((item) => (
              <Menu.Item
                key={item.label}
                className="owner-option"
                data-danger={item.destructive}
                disabled={item.disabled}
                onClick={item.onSelect}
              >
                {item.label}
              </Menu.Item>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
