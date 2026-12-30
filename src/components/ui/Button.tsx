import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  children: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  href?: string;
  className?: string;
  disabled?: boolean;
}

export function Button({
  variant = "primary",
  children,
  type = "button",
  onClick,
  href,
  className = "",
  disabled = false,
}: ButtonProps) {
  const classes = `button button-${variant} ${disabled ? "pointer-events-none" : ""} ${className}`;

  if (href) {
    const external = !href.startsWith("#");
    return (
      <a
        href={disabled ? undefined : href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-disabled={disabled}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={disabled ? undefined : onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
