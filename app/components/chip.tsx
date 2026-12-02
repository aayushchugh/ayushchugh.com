import type { FC, ReactNode } from "react";

interface ChipProps {
  tech?: string;
  children?: ReactNode;
  onClick?: () => void;
  className?: string;
}

const Chip: FC<ChipProps> = ({ tech, children, onClick, className = "" }) => {
  const Component = onClick ? "button" : "span";
  
  return (
    <Component
      className={`bg-neutral-50 border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 border font-mono text-xs text-neutral-600 dark:text-neutral-300 px-2 py-1 rounded-md ${onClick ? 'hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      type={onClick ? "button" : undefined}
    >
      {children || tech}
    </Component>
  );
};

export default Chip;
