import { type ReactNode } from "react";

type ContainerSize = "sm" | "md" | "lg" | "xl" | "wide";

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
  as?: "div" | "section" | "article" | "main";
}

const sizeStyles: Record<ContainerSize, string> = {
  sm: "max-w-[640px]",
  md: "max-w-[768px]",
  lg: "max-w-[1024px]",
  xl: "max-w-[1280px]",
  wide: "max-w-[1600px]",
};

export function Container({
  children,
  size = "xl",
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={`
        w-full mx-auto
        px-6 md:px-8 lg:px-12
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {children}
    </Tag>
  );
}
