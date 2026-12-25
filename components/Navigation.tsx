export function Navigation({
  label = "Sections",
  links,
  current,
}: {
  label?: string;
  links: Record<string, string>;
  current: string;
}) {
  return (
    <nav aria-label={label} className="owner-switch">
      {Object.entries(links).map(([href, name]) => (
        <a
          key={href}
          href={href}
          aria-current={current === href ? "location" : undefined}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
