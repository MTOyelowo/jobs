import type { FC, JSX } from "react";
import classNames from "classnames";

/**
 * Reusable Section Header Component
 *
 * FEATURES:
 * - Customizable header and subtitle text
 * - Multiple size variants for both header and subtitle
 * - Adjustable gap between header and subtitle
 * - Flexible text alignment options
 * - Custom text styles and colors
 * - Optional subtitle (can render header only)
 */

interface SectionHeaderProps {
  // Content
  header: string;
  subtitle?: string;

  // Size variants
  headerSize?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
  subtitleSize?: "sm" | "md" | "lg" | "xl";

  // Layout
  alignment?: "left" | "center" | "right";
  gap?: "sm" | "md" | "lg" | "xl";

  // Styling
  headerClassName?: string;
  subtitleClassName?: string;
  containerClassName?: string;

  // Colors (if not using custom classes)
  headerColor?: string;
  subtitleColor?: string;
}

const SectionHeader: FC<SectionHeaderProps> = ({
  header,
  subtitle,
  headerSize = "xl",
  subtitleSize = "md",
  alignment = "center",
  gap = "md",
  headerClassName,
  subtitleClassName,
  containerClassName,
  headerColor,
  subtitleColor,
}): JSX.Element => {
  // Header size classes
  const headerSizeClasses = {
    sm: "text-lg font-semibold",
    md: "text-xl font-semibold",
    lg: "text-2xl font-bold",
    xl: "text-3xl font-bold",
    "2xl": "text-4xl font-bold",
    "3xl": "text-5xl font-bold",
  };

  // Subtitle size classes
  const subtitleSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  // Gap classes
  const gapClasses = {
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6",
    xl: "gap-8",
  };

  // Alignment classes
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div
      className={classNames(
        "flex flex-col",
        gapClasses[gap],
        alignmentClasses[alignment],
        containerClassName
      )}
    >
      {/* Header */}
      <h1
        className={classNames(headerSizeClasses[headerSize], headerClassName)}
        style={headerColor ? { color: headerColor } : undefined}
      >
        {header}
      </h1>

      {/* Subtitle (conditional) */}
      {subtitle && (
        <p
          className={classNames(
            subtitleSizeClasses[subtitleSize],
            subtitleClassName
          )}
          style={subtitleColor ? { color: subtitleColor } : undefined}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
