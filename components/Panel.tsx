import { useId, type ComponentProps } from "react";
export function Panel({
  title,
  children,
  ...props
}: ComponentProps<"section"> & { title: string }) {
  const id = useId();
  return (
    <section className="owner-composition" aria-labelledby={id} {...props}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}
