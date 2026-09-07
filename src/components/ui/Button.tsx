import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  disabled?: boolean;
}

export function Button({
  variant = "primary",
  children,
  onClick,
  href,
  className = "",
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 text-[15px] font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary active:translate-y-px active:scale-[0.98] cursor-pointer";

  const disabledClasses = disabled
    ? "pointer-events-none cursor-not-allowed opacity-50"
    : "";

  const variantClasses = {
    primary:
      "bg-accent-primary text-white shadow-[0_6px_16px_rgba(36,71,216,0.28)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_rgba(36,71,216,0.34)] dark:shadow-[0_6px_20px_rgba(139,160,255,0.18)] dark:hover:shadow-[0_10px_28px_rgba(139,160,255,0.26)]",
    secondary:
      "border border-border bg-surface text-text-primary hover:-translate-y-0.5 hover:border-text-muted hover:shadow-card",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`;

  const content = (
    <span className="inline-flex items-center gap-2">{children}</span>
  );

  if (href) {
    return (
      <a
        href={disabled ? undefined : href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={disabled}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={disabled ? undefined : onClick} className={classes} disabled={disabled}>
      {content}
    </button>
  );
}
