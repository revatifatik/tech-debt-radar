import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60";
  const variants = {
    primary:
      "bg-[color:var(--primary)] text-[color:var(--primary-foreground)] shadow-[0_18px_40px_-24px_rgba(15,118,110,0.55)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-[color:var(--ring)]",
    secondary:
      "border border-[color:var(--border)] bg-[color:var(--surface-2)] text-[color:var(--foreground)] hover:bg-[color:var(--panel-muted)] focus-visible:ring-[color:var(--ring)]",
    ghost:
      "text-[color:var(--foreground)] hover:bg-[color:var(--panel-muted)] focus-visible:ring-[color:var(--ring)]",
    danger:
      "bg-[color:var(--danger)] text-[color:var(--danger-foreground)] shadow-[0_18px_40px_-24px_rgba(190,18,60,0.45)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-[color:var(--ring)]",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
};