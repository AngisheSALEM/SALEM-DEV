import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface PremiumButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function PremiumButton({
  children,
  className,
  variant = "primary",
  ...props
}: PremiumButtonProps) {
  const variants = {
    primary: "bg-white text-black hover:bg-white/90",
    secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/20 backdrop-blur-sm",
    outline: "bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10",
  };

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-full font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
