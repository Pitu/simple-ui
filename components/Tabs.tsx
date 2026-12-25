import { useId, useState, type ReactNode } from "react";

export function Tabs({
  label,
  items,
}: {
  label: string;
  items: Record<string, ReactNode>;
}) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const names = Object.keys(items);
  const active = selected < names.length ? selected : 0;
  return (
    <div>
      <div role="tablist" aria-label={label} className="owner-switch">
        {names.map((name, index) => (
          <button
            type="button"
            key={name}
            id={id + "-tab-" + index}
            role="tab"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            aria-controls={id + "-panel-" + index}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              const next = (
                {
                  ArrowLeft: (index + names.length - 1) % names.length,
                  ArrowRight: (index + 1) % names.length,
                  Home: 0,
                  End: names.length - 1,
                } as Record<string, number>
              )[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setSelected(next);
              document
                .getElementById(id + "-tab-" + next)
                ?.focus({ preventScroll: true });
            }}
          >
            {name}
          </button>
        ))}
      </div>
      {names.map((name, index) => (
        <div
          role="tabpanel"
          tabIndex={0}
          className="owner-tab-panel"
          key={name}
          hidden={active !== index}
          id={id + "-panel-" + index}
          aria-labelledby={id + "-tab-" + index}
        >
          {items[name]}
        </div>
      ))}
    </div>
  );
}
