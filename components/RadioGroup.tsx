import { useId } from "react";
export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  name?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="owner-radios" disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option} className="owner-choice">
          <input
            type="radio"
            name={name ?? id}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}
