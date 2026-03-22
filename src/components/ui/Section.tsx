import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
  muted?: boolean;
};

export function Section({
  id,
  children,
  className = "",
  as: Tag = "section",
  muted = false,
}: Props) {
  return (
    <Tag
      id={id}
      className={`section ${muted ? "section--muted" : ""} ${className}`.trim()}
    >
      <div className="section__inner">{children}</div>
    </Tag>
  );
}
