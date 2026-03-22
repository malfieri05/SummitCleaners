import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost";

type Base = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonProps = Base &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = Base &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | AnchorProps;

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: Props) {
  const base = "btn";
  const variants: Record<Variant, string> = {
    primary: "btn--primary",
    secondary: "btn--secondary",
    ghost: "btn--ghost",
  };
  const cls = `${base} ${variants[variant]} ${className}`.trim();

  if ("href" in rest && rest.href) {
    const { href, ...aRest } = rest;
    return (
      <a href={href} className={cls} {...aRest}>
        {children}
      </a>
    );
  }

  const { type = "button", ...btnRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={cls} {...btnRest}>
      {children}
    </button>
  );
}
