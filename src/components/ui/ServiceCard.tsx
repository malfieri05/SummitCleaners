import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function ServiceCard({ title, children }: Props) {
  return (
    <article className="service-card">
      <h3 className="service-card__title">{title}</h3>
      <p className="service-card__copy">{children}</p>
    </article>
  );
}
