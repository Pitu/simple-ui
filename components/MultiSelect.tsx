import { Picker, type PickerProps } from "./Combobox";
export function MultiSelect(props: PickerProps<true>) {
  return <Picker {...props} multiple />;
}
