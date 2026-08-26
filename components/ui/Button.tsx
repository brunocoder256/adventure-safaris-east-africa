import { type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "accent";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-forest-800 text-white hover:bg-forest-700 active:bg-forest-900 shadow-md hover:shadow-lg",
  secondary:
    "bg-sand-200 text-forest-900 hover:bg-sand-300 active:bg-sand-400",
  outline:
    "border-2 border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white active:bg-forest-900",
  ghost:
    "text-forest-800 hover:bg-forest-50 active:bg-forest-100",
  accent:
    "bg-gold-600 text-forest-950 hover:bg-gold-500 active:bg-gold-700 shadow-md hover:shadow-lg",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-body-sm",
  md: "px-7 py-3.5 text-body",
  lg: "px-9 py-4.5 text-body-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-medium
        rounded-full
        transition-all duration-normal ease-default
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
        disabled:opacity-50 disabled:cursor-not-allowed
        cursor-pointer
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
