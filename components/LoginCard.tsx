import { type ComponentProps } from "react";
export function LoginCard({
  title,
  description,
  children,
  ...props
}: ComponentProps<"form"> & { title: string; description: string }) {
  return (
    <section className="owner-login">
      <div>
        <form {...props}>
          <h2>{title}</h2>
          <p>{description}</p>
          {children}
        </form>
      </div>
    </section>
  );
}
