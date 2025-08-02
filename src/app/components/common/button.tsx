import type { FC, JSX, ButtonHTMLAttributes } from "react";
import classNames from "classnames";

/**
 * Simple Reusable Button Component
 *
 * VARIANTS:
 * - filled: Solid background (default)
 * - outline: Transparent background with border
 *
 * SIZES:
 * - sm: Small button
 * - md: Medium button (default)
 * - lg: Large button
 */

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "filled" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

const Button: FC<ButtonProps> = ({
  children,
  variant = "filled",
  size = "md",
  fullWidth = false,
  className,
  ...props
}): JSX.Element => {
  return (
    <button
      className={classNames(
        // Base styles
        "font-medium transition-all duration-200 border rounded-lg",
        "focus:outline-none focus:ring-2 focus:ring-[#149DFF] focus:ring-opacity-50",
        "disabled:opacity-50 disabled:cursor-not-allowed",

        // Size variants
        {
          "px-3 py-2 text-sm": size === "sm",
          "px-4 py-2 text-base": size === "md",
          "px-5 py-3 text-lg": size === "lg",
        },

        // Style variants
        {
          "bg-[#149DFF] text-white border-[#149DFF] hover:bg-[#1285D1]":
            variant === "filled",
          "bg-transparent text-[#149DFF] border-[#149DFF] hover:bg-[#149DFF] hover:bg-opacity-10 hover:text-white":
            variant === "outline",
        },

        // Width
        {
          "w-full": fullWidth,
        },

        // Custom classes
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
