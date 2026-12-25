import { Combobox as Box } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import { useId } from "react";
export type PickerProps<M extends boolean> = Pick<
  Box.Root.Props<string, M>,
  "value" | "defaultValue" | "onValueChange" | "disabled" | "name" | "required"
> & { label: string; options: readonly string[]; placeholder?: string };
export function Picker<M extends boolean>({
  label,
  options,
  placeholder = "Search…",
  multiple,
  ...props
}: PickerProps<M> & { multiple: M }) {
  const id = useId();
  const input = <Box.Input id={id} placeholder={placeholder} />;
  return (
    <Box.Root<string, M> items={options} multiple={multiple} {...props}>
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <Box.InputGroup className="owner-picker">
          {multiple ? (
            <Box.Chips className="owner-chips">
              <Box.Value>
                {(values: string[]) =>
                  values.map((item) => (
                    <Box.Chip className="owner-chip" key={item}>
                      {item}
                      <Box.ChipRemove aria-label={"Remove " + item}>
                        <X size={14} />
                      </Box.ChipRemove>
                    </Box.Chip>
                  ))
                }
              </Box.Value>
              {input}
            </Box.Chips>
          ) : (
            input
          )}
          <Box.Trigger aria-label={"Show " + label}>
            <ChevronDown size={16} />
          </Box.Trigger>
        </Box.InputGroup>
      </div>
      <Box.Portal>
        <Box.Positioner className="owner-floating" sideOffset={6}>
          <Box.Popup className="owner-surface owner-results">
            <Box.Empty className="owner-no-results">No matches</Box.Empty>
            <Box.List>
              {(item: string) => (
                <Box.Item className="owner-option" key={item} value={item}>
                  {item}
                  <Box.ItemIndicator>
                    <Check size={15} />
                  </Box.ItemIndicator>
                </Box.Item>
              )}
            </Box.List>
          </Box.Popup>
        </Box.Positioner>
      </Box.Portal>
    </Box.Root>
  );
}
export function Combobox(props: PickerProps<false>) {
  return <Picker {...props} multiple={false} />;
}
