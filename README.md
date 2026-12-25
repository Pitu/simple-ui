# Owner UI

Open [index.html](./index.html) directly. Components groups interactive examples by purpose. Demo shows the same components together in a dashboard. The header links use `#components` and `#demo`.

## Using the components

Each component has a named export in its own file. Load the shared stylesheet once at the application entry point and put the UI inside an `owner-app` container.

```tsx
import "./components/styles.css";
import { Button } from "./components/Button";
import { Field } from "./components/Field";

export function Profile() {
  return (
    <div className="owner-app">
      <Field label="Display name" />
      <Button variant="primary">Save</Button>
    </div>
  );
}
```

Alternatively, `import { Button, Field } from "./components"` loads the shared styles automatically. The gallery stylesheet only handles the showcase layout.

Button defaults to secondary. Use primary for the main action and text for low-emphasis actions. Use an anchor with an href for navigation. IconButton requires an accessible label.

## Editing

Run `bun install` once, then `bun run build` to regenerate the standalone HTML after edits. Run `bunx tsc` to check types.

- [Catalog.tsx](./Catalog.tsx) contains the component examples.
- [Demo.tsx](./Demo.tsx) contains the dashboard and shared example compositions.
- [samples.ts](./samples.ts) supplies local sample data.

## Overlays

Open Dialog or Alert with a dialog ref and `showModal()`. Both allow Escape, backdrop dismissal in browsers supporting `closedby`, and a close button by default. Set `dismissible={false}` to require an explicit response. Include a reachable action in a required Dialog, such as a submit button inside a form with `method="dialog"`. Alert includes an acknowledgment button. Use Notice for inline messages.

At widths up to 640px the modal becomes a bottom sheet capped at two thirds of the dynamic viewport height. The native select picker keeps platform behavior in browsers without customizable select support.

## Forms and feedback

- Checkbox supports a mixed state through `indeterminate`. RadioGroup takes `options`, `value` and `onChange`. Switch and Textarea accept native input and textarea props respectively.
- Combobox and MultiSelect take a list of unique strings in `options`. Use `defaultValue` for an initial selection or `value` and `onValueChange` for controlled use. MultiSelect uses an array of values.
- DropdownMenu takes labeled actions with `onSelect`. Tooltip wraps one focusable element that forwards its ref and trigger props. These controls and the searchable pickers use Base UI.
- Button supports `variant="destructive"`. Set `loading` while an action runs to show a spinner, mark the button busy and prevent repeat submissions.
- Give a standalone Spinner a label. Skeleton is decorative. Toast calls `onDismiss` after six seconds by default. Set `duration={0}` for manual dismissal.
